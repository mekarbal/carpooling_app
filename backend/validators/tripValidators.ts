import { body, param, query } from "express-validator";
const MESSAGES = require("../constants/messages");
const { TRIP_SORT_KEYS, MAX_LIMIT } = require("../constants/pagination");

exports.listTripsRules = [
  query("sort")
    .optional()
    .isIn(TRIP_SORT_KEYS)
    .withMessage(MESSAGES.VALIDATION.INVALID_SORT),
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage(MESSAGES.VALIDATION.INVALID_PAGE),
  query("limit")
    .optional()
    .isInt({ min: 1, max: MAX_LIMIT })
    .withMessage(MESSAGES.VALIDATION.INVALID_LIMIT),
];

exports.createTripRules = [
  body("departure.city")
    .trim()
    .notEmpty()
    .withMessage(MESSAGES.VALIDATION.DEPARTURE_CITY_REQUIRED),
  body("arrival.city")
    .trim()
    .notEmpty()
    .withMessage(MESSAGES.VALIDATION.ARRIVAL_CITY_REQUIRED),
  body("dateTime")
    .isISO8601()
    .withMessage(MESSAGES.VALIDATION.INVALID_DATETIME),
  body("availableSeats")
    .isInt({ min: 1 })
    .withMessage(MESSAGES.VALIDATION.MIN_SEATS),
  body("price")
    .isFloat({ min: 0 })
    .withMessage(MESSAGES.VALIDATION.NEGATIVE_PRICE),
];

exports.tripIdParamRule = [
  param("id").isMongoId().withMessage(MESSAGES.VALIDATION.INVALID_TRIP_ID),
];
