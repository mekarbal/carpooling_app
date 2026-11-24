import type {} from "express";
declare global {
  namespace Express {
    interface Request {
      lang?: string;
      t?: (key: string, vars?: Record<string, string | number>) => string;
      user?: {
        id: string;
        role: string;
      };
    }
  }
}
