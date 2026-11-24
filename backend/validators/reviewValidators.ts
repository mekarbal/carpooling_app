import { body, param, query } from "express-validator";
const MESSAGES = require("../constants/messages");
const { MAX_LIMIT } = require("../constants/pagination");

exports.createReviewRules = [
  body("tripId").isMongoId().withMessage(MESSAGES.VALIDATION.INVALID_TRIP_ID),
  body("targetId").isMongoId().withMessage(MESSAGES.VALIDATION.INVALID_USER_ID),
  body("rating")
    .isInt({ min: 1, max: 5 })
    .withMessage(MESSAGES.VALIDATION.RATING_RANGE),
  body("comment").optional().isString().isLength({ max: 1000 }),
];

exports.userIdParamRule = [
  param("userId").isMongoId().withMessage(MESSAGES.VALIDATION.INVALID_USER_ID),
];

exports.listUserReviewsRules = [
  param("userId").isMongoId().withMessage(MESSAGES.VALIDATION.INVALID_USER_ID),
  query("page")
    .optional()
    .isInt({ min: 1 })
    .withMessage(MESSAGES.VALIDATION.INVALID_PAGE),
  query("limit")
    .optional()
    .isInt({ min: 1, max: MAX_LIMIT })
    .withMessage(MESSAGES.VALIDATION.INVALID_LIMIT),
];

exports.myReviewRules = [
  query("tripId").isMongoId().withMessage(MESSAGES.VALIDATION.INVALID_TRIP_ID),
  query("targetId")
    .isMongoId()
    .withMessage(MESSAGES.VALIDATION.INVALID_USER_ID),
];
