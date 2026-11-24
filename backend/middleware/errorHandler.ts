import type { NextFunction, Request, Response } from "express";
const AppError = require("../utils/AppError");
const MESSAGES = require("../constants/messages");
const { translate, DEFAULT_LANG } = require("../utils/i18n");

const handleCastError = (err: any) => {
  const error = AppError.badRequest(MESSAGES.VALIDATION.INVALID_ID);
  error.vars = { value: err.value };

  return error;
};

const handleDuplicateKeyError = (err: any) => {
  const field = Object.keys(err.keyValue)[0];
  const value = err.keyValue[field];

  const error = AppError.conflict(MESSAGES.VALIDATION.DUPLICATE_FIELD);
  error.vars = { field, value };

  return error;
};

const handleValidationError = (err: any) => {
  const errors = Object.values(err.errors).map((el: any) => el.message);

  const appError = AppError.badRequest(MESSAGES.VALIDATION.INVALID_DATA);
  appError.errors = errors;

  return appError;
};

const handleJWTError = () => AppError.unauthorized(MESSAGES.AUTH.INVALID_TOKEN);
const handleJWTExpiredError = () =>
  AppError.unauthorized(MESSAGES.AUTH.EXPIRED_TOKEN);

const resolveMessage = (err: any, lang: string) =>
  err.isOperational ? translate(err.message, lang, err.vars) : err.message;

const resolveErrorsList = (err: any, lang: string) =>
  Array.isArray(err.errors)
    ? err.errors.map((e: string) => translate(e, lang))
    : undefined;

const sendErrorDev = (err: any, res: Response, lang: string) => {
  res.status(err.statusCode).json({
    status: err.status,
    message: resolveMessage(err, lang),
    errors: resolveErrorsList(err, lang),
    stack: err.stack,
    error: err,
  });
};

const sendErrorProd = (err: any, res: Response, lang: string) => {
  if (err.isOperational) {
    return res.status(err.statusCode).json({
      status: err.status,
      message: resolveMessage(err, lang),
      ...(err.errors && { errors: resolveErrorsList(err, lang) }),
    });
  }

  res.status(500).json({
    status: "error",
    message: translate(MESSAGES.SERVER.INTERNAL_ERROR, lang),
  });
};

module.exports = (
  err: any,
  req: Request,
  res: Response,
  next: NextFunction,
): void => {
  err.statusCode = err.statusCode || 500;
  err.status = err.status || "error";

  const lang = req.lang || DEFAULT_LANG;

  let error = err;
  if (err.name === "CastError") error = handleCastError(err);
  if (err.code === 11000) error = handleDuplicateKeyError(err);
  if (err.name === "ValidationError") error = handleValidationError(err);
  if (err.name === "JsonWebTokenError") error = handleJWTError();
  if (err.name === "TokenExpiredError") error = handleJWTExpiredError();

  if (process.env.NODE_ENV === "development") {
    sendErrorDev(error, res, lang);
    return;
  }

  sendErrorProd(error, res, lang);
};
