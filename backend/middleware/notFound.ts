import type { NextFunction, Request, Response } from "express";
const AppError = require("../utils/AppError");

module.exports = (req: Request, res: Response, next: NextFunction): void => {
  next(AppError.notFound(`Route ${req.method} ${req.originalUrl} introuvable`));
};
