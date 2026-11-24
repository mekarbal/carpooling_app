import jwt from "jsonwebtoken";
import type { NextFunction, Request, Response } from "express";
import "../types/express";
const AppError = require("../utils/AppError");
const MESSAGES = require("../constants/messages");

interface JwtPayload {
  id: string;
  role: string;
}

const protect = (req: Request, res: Response, next: NextFunction): void => {
  const authHeader = req.headers.authorization;

  if (!authHeader || !authHeader.startsWith("Bearer ")) {
    return next(AppError.unauthorized(MESSAGES.AUTH.MISSING_TOKEN));
  }

  const token = authHeader.split(" ")[1];

  try {
    req.user = jwt.verify(
      token,
      process.env.JWT_SECRET as string,
    ) as JwtPayload;

    next();
  } catch (err) {
    next(err);
  }
};

const requireRole =
  (...roles: string[]) =>
  (req: Request, res: Response, next: NextFunction): void => {
    if (!roles.includes(req.user!.role)) {
      return next(AppError.forbidden(MESSAGES.AUTH.FORBIDDEN));
    }

    next();
  };

module.exports = { protect, requireRole };
