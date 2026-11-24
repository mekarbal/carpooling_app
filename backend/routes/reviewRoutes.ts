import express from "express";
import "../types/express";
import catchAsync = require("../middleware/catchAsync");
const Review = require("../models/Review");
const User = require("../models/User");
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
  createReviewRules,
  listUserReviewsRules,
  myReviewRules,
} = require("../validators/reviewValidators");
const { DEFAULT_PAGE, DEFAULT_LIMIT } = require("../constants/pagination");

const router = express.Router();

router.post(
  "/",
  protect,
  createReviewRules,
  validate,
  catchAsync(async (req, res) => {
    const { tripId, targetId, rating, comment } = req.body;

    const trip = await Trip.findById(tripId);

    if (!trip) throw AppError.notFound(MESSAGES.TRIP.NOT_FOUND);
    if (trip.status !== TRIP_STATUS.COMPLETED)
      throw AppError.badRequest(MESSAGES.REVIEW.TRIP_NOT_COMPLETED);

    const isDriver = trip.driver.toString() === req.user!.id;

    if (!isDriver) {
      const ownBooking = await Booking.findOne({
        trip: tripId,
        passenger: req.user!.id,
        status: BOOKING_STATUS.CONFIRMED,
      });
      if (!ownBooking)
        throw AppError.forbidden(MESSAGES.REVIEW.NOT_PARTICIPANT);
      if (targetId !== trip.driver.toString())
        throw AppError.badRequest(MESSAGES.REVIEW.INVALID_TARGET);
    } else {
      const targetBooking = await Booking.findOne({
        trip: tripId,
        passenger: targetId,
        status: BOOKING_STATUS.CONFIRMED,
      });
      if (!targetBooking)
        throw AppError.badRequest(MESSAGES.REVIEW.INVALID_TARGET);
    }

    let review;

    try {
      review = await Review.create({
        trip: tripId,
        author: req.user!.id,
        target: targetId,
        rating,
        comment,
      });
    } catch (err: any) {
      if (err.code === 11000)
        throw AppError.conflict(MESSAGES.REVIEW.ALREADY_REVIEWED);
      throw err;
    }

    const reviews = await Review.find({ target: targetId });

    const average =
      reviews.reduce((sum: number, r: any) => sum + r.rating, 0) /
      reviews.length;

    await User.findByIdAndUpdate(targetId, {
      averageRating: average.toFixed(1),
      reviewCount: reviews.length,
    });

    notifyUser(req, targetId, SOCKET_EVENTS.REVIEW_RECEIVED, {
      tripId: trip._id,
      departureCity: trip.departure.city,
      arrivalCity: trip.arrival.city,
      rating,
      authorId: req.user!.id,
    });

    res.status(201).json(review);
  }),
);

router.get(
  "/mine",
  protect,
  myReviewRules,
  validate,
  catchAsync(async (req, res) => {
    const { tripId, targetId } = req.query;
    const review = await Review.findOne({
      trip: tripId,
      target: targetId,
      author: req.user!.id,
    });
    res.json(review);
  }),
);

router.get(
  "/user/:userId",
  listUserReviewsRules,
  validate,
  catchAsync(async (req, res) => {
    const { page, limit } = req.query as Record<string, string | undefined>;
    const currentPage = Number(page) || DEFAULT_PAGE;
    const pageSize = Number(limit) || DEFAULT_LIMIT;
    const filter = { target: req.params.userId };

    const [items, total] = await Promise.all([
      Review.find(filter)
        .populate("author", "name")
        .populate("trip", "departure arrival dateTime")
        .sort({ createdAt: -1, _id: 1 })
        .skip((currentPage - 1) * pageSize)
        .limit(pageSize),
      Review.countDocuments(filter),
    ]);

    res.json({
      items,
      total,
      page: currentPage,
      limit: pageSize,
      pages: Math.max(1, Math.ceil(total / pageSize)),
    });
  }),
);

module.exports = router;
