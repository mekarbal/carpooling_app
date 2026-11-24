import { body } from "express-validator";
const MESSAGES = require("../constants/messages");

exports.registerRules = [
  body("name").trim().notEmpty().withMessage(MESSAGES.VALIDATION.NAME_REQUIRED),
  body("email")
    .isEmail()
    .withMessage(MESSAGES.VALIDATION.INVALID_EMAIL)
    .normalizeEmail(),
  body("password")
    .isLength({ min: 6 })
    .withMessage(MESSAGES.VALIDATION.PASSWORD_MIN_LENGTH),
  body("phone").optional().isString(),
];

exports.loginRules = [
  body("email")
    .isEmail()
    .withMessage(MESSAGES.VALIDATION.INVALID_EMAIL)
    .normalizeEmail(),
  body("password")
    .notEmpty()
    .withMessage(MESSAGES.VALIDATION.PASSWORD_REQUIRED),
];

exports.updateMeRules = [
  body("name")
    .optional()
    .trim()
    .notEmpty()
    .withMessage(MESSAGES.VALIDATION.NAME_REQUIRED),
  body("phone").optional().isString(),
  body("vehicle.brand").optional().isString(),
  body("vehicle.model").optional().isString(),
  body("vehicle.color").optional().isString(),
  body("vehicle.plateNumber").optional().isString(),
];
