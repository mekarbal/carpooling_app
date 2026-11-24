import { validationResult } from "express-validator";
import type { NextFunction, Request, Response } from "express";
const AppError = require("../utils/AppError");
const MESSAGES = require("../constants/messages");

module.exports = (req: Request, res: Response, next: NextFunction): void => {
  const result = validationResult(req);

  if (result.isEmpty()) return next();

  const errors = result.array().map((e) => e.msg);

  const error = AppError.badRequest(MESSAGES.VALIDATION.INVALID_DATA);
  error.errors = errors;

  next(error);
};
