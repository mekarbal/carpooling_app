import { body, param } from "express-validator";
const MESSAGES = require("../constants/messages");

exports.createBookingRules = [
  body("tripId").isMongoId().withMessage(MESSAGES.VALIDATION.INVALID_TRIP_ID),
  body("seatsBooked")
    .optional()
    .isInt({ min: 1 })
    .withMessage(MESSAGES.VALIDATION.MIN_SEATS_BOOKED),
];

exports.bookingIdParamRule = [
  param("id").isMongoId().withMessage(MESSAGES.VALIDATION.INVALID_BOOKING_ID),
];

exports.tripIdRouteParamRule = [
  param("tripId").isMongoId().withMessage(MESSAGES.VALIDATION.INVALID_TRIP_ID),
];
