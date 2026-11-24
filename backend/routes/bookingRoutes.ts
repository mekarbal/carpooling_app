import express from "express";
import mongoose from "mongoose";
import "../types/express";
import catchAsync = require("../middleware/catchAsync");
const Booking = require("../models/Booking");
const Trip = require("../models/Trip");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");
const AppError = require("../utils/AppError");
const MESSAGES = require("../constants/messages");
const { TRIP_STATUS, BOOKING_STATUS } = require("../constants/status");
const SOCKET_EVENTS = require("../constants/socketEvents");
const { notifyUser } = require("../utils/notify");
const {
  createBookingRules,
  bookingIdParamRule,
  tripIdRouteParamRule,
} = require("../validators/bookingValidators");

const router = express.Router();

router.post(
  "/",
  protect,
  createBookingRules,
  validate,
  catchAsync(async (req, res) => {
    const { tripId, seatsBooked = 1 } = req.body;

    const session = await mongoose.startSession();

    let trip: any;
    let booking: any;

    try {
      await session.withTransaction(async () => {
        trip = await Trip.findById(tripId).session(session);

        if (!trip) throw AppError.notFound(MESSAGES.TRIP.NOT_FOUND);

        if (trip.status !== TRIP_STATUS.ACTIVE)
          throw AppError.badRequest(MESSAGES.TRIP.UNAVAILABLE);

        if (trip.availableSeats < seatsBooked) {
          throw AppError.badRequest(MESSAGES.BOOKING.NOT_ENOUGH_SEATS);
        }

        if (trip.driver.toString() === req.user!.id) {
          throw AppError.badRequest(MESSAGES.BOOKING.OWN_TRIP);
        }

        booking = await Booking.findOne({
          trip: tripId,
          passenger: req.user!.id,
        }).session(session);

        if (booking?.status === BOOKING_STATUS.REJECTED) {
          throw AppError.forbidden(MESSAGES.BOOKING.ALREADY_REJECTED);
        }
        if (booking && booking.status !== BOOKING_STATUS.CANCELLED) {
          throw AppError.conflict(MESSAGES.BOOKING.ALREADY_BOOKED);
        }

        try {
          if (booking) {
            booking.status = BOOKING_STATUS.PENDING;
            booking.seatsBooked = seatsBooked;
          } else {
            booking = new Booking({
              trip: tripId,
              passenger: req.user!.id,
              seatsBooked,
            });
          }

          await booking.save({ session });
        } catch (err: any) {
          if (err.code === 11000)
            throw AppError.conflict(MESSAGES.BOOKING.ALREADY_BOOKED);
          throw err;
        }

        trip.availableSeats -= seatsBooked;
        if (trip.availableSeats <= 0) trip.status = TRIP_STATUS.FULL;

        await trip.save({ session });
      });
    } finally {
      await session.endSession();
    }

    notifyUser(req, trip.driver, SOCKET_EVENTS.NEW_BOOKING, {
      bookingId: booking._id,
      tripId: trip._id,
      departureCity: trip.departure.city,
      arrivalCity: trip.arrival.city,
      passengerId: booking.passenger,
    });

    res.status(201).json(booking);
  }),
);

router.put(
  "/:id/confirm",
  protect,
  bookingIdParamRule,
  validate,
  catchAsync(async (req, res) => {
    const booking = await Booking.findById(req.params.id).populate("trip");

    if (!booking) throw AppError.notFound(MESSAGES.BOOKING.NOT_FOUND);

    if (booking.trip.driver.toString() !== req.user!.id) {
      throw AppError.forbidden(MESSAGES.AUTH.FORBIDDEN);
    }

    if (
      booking.status === BOOKING_STATUS.CANCELLED ||
      booking.status === BOOKING_STATUS.REJECTED
    ) {
      throw AppError.badRequest(MESSAGES.BOOKING.CANNOT_CONFIRM);
    }
    
    if (
      booking.trip.status !== TRIP_STATUS.ACTIVE &&
      booking.trip.status !== TRIP_STATUS.FULL
    ) {
      throw AppError.badRequest(MESSAGES.TRIP.UNAVAILABLE);
    }

    booking.status = BOOKING_STATUS.CONFIRMED;
    await booking.save();

    notifyUser(req, booking.passenger, SOCKET_EVENTS.BOOKING_CONFIRMED, {
      bookingId: booking._id,
      tripId: booking.trip._id,
      departureCity: booking.trip.departure.city,
      arrivalCity: booking.trip.arrival.city,
      driverId: booking.trip.driver,
    });

    res.json(booking);
  }),
);

router.put(
  "/:id/reject",
  protect,
  bookingIdParamRule,
  validate,
  catchAsync(async (req, res) => {
    const session = await mongoose.startSession();

    let booking: any;

    try {
      await session.withTransaction(async () => {
        booking = await Booking.findById(req.params.id)
          .populate("trip")
          .session(session);

        if (!booking) throw AppError.notFound(MESSAGES.BOOKING.NOT_FOUND);
        if (booking.trip.driver.toString() !== req.user!.id) {
          throw AppError.forbidden(MESSAGES.AUTH.FORBIDDEN);
        }
        if (booking.status !== BOOKING_STATUS.PENDING) {
          throw AppError.badRequest(MESSAGES.BOOKING.CANNOT_REJECT);
        }

        booking.trip.availableSeats += booking.seatsBooked;
        if (booking.trip.status === TRIP_STATUS.FULL)
          booking.trip.status = TRIP_STATUS.ACTIVE;

        await booking.trip.save({ session });

        booking.status = BOOKING_STATUS.REJECTED;
        await booking.save({ session });
      });
    } finally {
      await session.endSession();
    }

    notifyUser(req, booking.passenger, SOCKET_EVENTS.BOOKING_REJECTED, {
      bookingId: booking._id,
      tripId: booking.trip._id,
      departureCity: booking.trip.departure.city,
      arrivalCity: booking.trip.arrival.city,
      driverId: booking.trip.driver,
    });

    res.json({ message: req.t!(MESSAGES.BOOKING.REJECTED) });
  }),
);

router.put(
  "/:id/cancel",
  protect,
  bookingIdParamRule,
  validate,
  catchAsync(async (req, res) => {
    const session = await mongoose.startSession();

    let booking: any;
    let didCancel = false;

    try {
      await session.withTransaction(async () => {
        booking = await Booking.findById(req.params.id)
          .populate("trip")
          .session(session);

        if (!booking) throw AppError.notFound(MESSAGES.BOOKING.NOT_FOUND);
        if (booking.passenger.toString() !== req.user!.id) {
          throw AppError.forbidden(MESSAGES.AUTH.FORBIDDEN);
        }

        if (
          booking.status === BOOKING_STATUS.PENDING ||
          booking.status === BOOKING_STATUS.CONFIRMED
        ) {
          booking.trip.availableSeats += booking.seatsBooked;
          if (booking.trip.status === TRIP_STATUS.FULL)
            booking.trip.status = TRIP_STATUS.ACTIVE;

          await booking.trip.save({ session });

          booking.status = BOOKING_STATUS.CANCELLED;
          await booking.save({ session });

          didCancel = true;
        }
      });
    } finally {
      await session.endSession();
    }

    if (didCancel) {
      notifyUser(req, booking.trip.driver, SOCKET_EVENTS.BOOKING_CANCELLED, {
        bookingId: booking._id,
        tripId: booking.trip._id,
        departureCity: booking.trip.departure.city,
        arrivalCity: booking.trip.arrival.city,
        passengerId: booking.passenger,
      });
    }

    res.json({ message: req.t!(MESSAGES.BOOKING.CANCELLED) });
  }),
);

router.get(
  "/mine",
  protect,
  catchAsync(async (req, res) => {
    const bookings = await Booking.find({ passenger: req.user!.id }).populate({
      path: "trip",
      populate: { path: "driver", select: "name vehicle" },
    });

    res.json(bookings);
  }),
);

router.get(
  "/trip/:tripId",
  protect,
  tripIdRouteParamRule,
  validate,
  catchAsync(async (req, res) => {
    const trip = await Trip.findById(req.params.tripId);

    if (!trip) throw AppError.notFound(MESSAGES.TRIP.NOT_FOUND);
    if (trip.driver.toString() !== req.user!.id) {
      throw AppError.forbidden(MESSAGES.AUTH.FORBIDDEN);
    }

    const bookings = await Booking.find({ trip: req.params.tripId }).populate(
      "passenger",
      "name averageRating",
    );

    res.json(bookings);
  }),
);

module.exports = router;
