import express from "express";
import "../types/express";
import catchAsync = require("../middleware/catchAsync");
const Trip = require("../models/Trip");
const Booking = require("../models/Booking");
const { protect } = require("../middleware/auth");
const validate = require("../middleware/validate");
const AppError = require("../utils/AppError");
const MESSAGES = require("../constants/messages");
const { TRIP_STATUS, BOOKING_STATUS } = require("../constants/status");
const SOCKET_EVENTS = require("../constants/socketEvents");
const { notifyUser } = require("../utils/notify");
const {
  createTripRules,
  listTripsRules,
  tripIdParamRule,
} = require("../validators/tripValidators");
const {
  DEFAULT_PAGE,
  DEFAULT_LIMIT,
  TRIP_SORTS,
  DEFAULT_TRIP_SORT,
} = require("../constants/pagination");

const router = express.Router();

router.post(
  "/",
  protect,
  createTripRules,
  validate,
  catchAsync(async (req, res) => {
    const trip = await Trip.create({ ...req.body, driver: req.user!.id });

    res.status(201).json(trip);
  }),
);

router.get(
  "/",
  listTripsRules,
  validate,
  catchAsync(async (req, res) => {
    const { departure, arrival, date, sort, page, limit } = req.query as Record<
      string,
      string | undefined
    >;
    const filter: Record<string, unknown> = { status: TRIP_STATUS.ACTIVE };

    if (departure) filter["departure.city"] = new RegExp(departure, "i");
    if (arrival) filter["arrival.city"] = new RegExp(arrival, "i");

    if (date) {
      const start = new Date(date);
      if (Number.isNaN(start.getTime())) {
        throw AppError.badRequest(MESSAGES.TRIP.INVALID_DATE);
      }

      const end = new Date(start);
      end.setDate(end.getDate() + 1);

      filter.dateTime = { $gte: start, $lt: end };
    }

    const currentPage = Number(page) || DEFAULT_PAGE;
    const pageSize = Number(limit) || DEFAULT_LIMIT;
    const sortStage =
      TRIP_SORTS[sort as string] ?? TRIP_SORTS[DEFAULT_TRIP_SORT];

    const [result] = await Trip.aggregate([
      { $match: filter },
      {
        $lookup: {
          from: "users",
          localField: "driver",
          foreignField: "_id",
          as: "driver",
        },
      },
      { $unwind: "$driver" },
      {
        $project: {
          departure: 1,
          arrival: 1,
          dateTime: 1,
          availableSeats: 1,
          price: 1,
          description: 1,
          status: 1,
          "driver._id": 1,
          "driver.name": 1,
          "driver.averageRating": 1,
          "driver.vehicle": 1,
          "driver.profilePhoto": 1,
        },
      },
      { $sort: { ...sortStage, _id: 1 } },
      {
        $facet: {
          items: [
            { $skip: (currentPage - 1) * pageSize },
            { $limit: pageSize },
          ],
          total: [{ $count: "count" }],
        },
      },
    ]);

    const total = result?.total?.[0]?.count ?? 0;
    res.json({
      items: result?.items ?? [],
      total,
      page: currentPage,
      limit: pageSize,
      pages: Math.max(1, Math.ceil(total / pageSize)),
    });
  }),
);

router.get(
  "/mine",
  protect,
  catchAsync(async (req, res) => {
    const trips = await Trip.find({ driver: req.user!.id }).sort({
      dateTime: -1,
    });

    res.json(trips);
  }),
);

router.get(
  "/:id",
  tripIdParamRule,
  validate,
  catchAsync(async (req, res) => {
    const trip = await Trip.findById(req.params.id).populate(
      "driver",
      "name averageRating vehicle profilePhoto",
    );

    if (!trip) throw AppError.notFound(MESSAGES.TRIP.NOT_FOUND);

    res.json(trip);
  }),
);

router.put(
  "/:id",
  protect,
  tripIdParamRule,
  validate,
  catchAsync(async (req, res) => {
    const trip = await Trip.findById(req.params.id);

    if (!trip) throw AppError.notFound(MESSAGES.TRIP.NOT_FOUND);
    if (trip.driver.toString() !== req.user!.id) {
      throw AppError.forbidden(MESSAGES.AUTH.FORBIDDEN);
    }

    Object.assign(trip, req.body);
    await trip.save();

    res.json(trip);
  }),
);

router.put(
  "/:id/complete",
  protect,
  tripIdParamRule,
  validate,
  catchAsync(async (req, res) => {
    const trip = await Trip.findById(req.params.id);

    if (!trip) throw AppError.notFound(MESSAGES.TRIP.NOT_FOUND);
    if (trip.driver.toString() !== req.user!.id) {
      throw AppError.forbidden(MESSAGES.AUTH.FORBIDDEN);
    }
    if (trip.status === TRIP_STATUS.CANCELLED)
      throw AppError.badRequest(MESSAGES.TRIP.CANNOT_COMPLETE);
    if (trip.status === TRIP_STATUS.COMPLETED)
      throw AppError.conflict(MESSAGES.TRIP.ALREADY_COMPLETED);

    trip.status = TRIP_STATUS.COMPLETED;
    await trip.save();

    const confirmedBookings = await Booking.find({
      trip: trip._id,
      status: BOOKING_STATUS.CONFIRMED,
    });

    confirmedBookings.forEach((booking: any) => {
      notifyUser(req, booking.passenger, SOCKET_EVENTS.TRIP_COMPLETED, {
        tripId: trip._id,
        departureCity: trip.departure.city,
        arrivalCity: trip.arrival.city,
      });
    });

    res.json(trip);
  }),
);

router.delete(
  "/:id",
  protect,
  tripIdParamRule,
  validate,
  catchAsync(async (req, res) => {
    const trip = await Trip.findById(req.params.id);

    if (!trip) throw AppError.notFound(MESSAGES.TRIP.NOT_FOUND);
    if (trip.driver.toString() !== req.user!.id) {
      throw AppError.forbidden(MESSAGES.AUTH.FORBIDDEN);
    }
    if (trip.status === TRIP_STATUS.COMPLETED)
      throw AppError.badRequest(MESSAGES.TRIP.ALREADY_COMPLETED);

    trip.status = TRIP_STATUS.CANCELLED;
    await trip.save();

    const activeBookings = await Booking.find({
      trip: trip._id,
      status: { $nin: [BOOKING_STATUS.CANCELLED, BOOKING_STATUS.REJECTED] },
    });

    activeBookings.forEach((booking: any) => {
      notifyUser(req, booking.passenger, SOCKET_EVENTS.TRIP_CANCELLED, {
        tripId: trip._id,
        departureCity: trip.departure.city,
        arrivalCity: trip.arrival.city,
      });
    });

    res.json({ message: req.t!(MESSAGES.TRIP.CANCELLED) });
  }),
);

module.exports = router;
