import type { Request } from "express";

const notifyUser = (
  req: Request,
  userId: {
    toString(): string;
  },
  event: string,
  payload: Record<string, unknown>,
): void => {
  req.app.get("io").to(userId.toString()).emit(event, payload);
};

module.exports = { notifyUser };
