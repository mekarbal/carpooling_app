import type { NextFunction, Request, Response } from "express";
const { translate, SUPPORTED_LANGS, DEFAULT_LANG } = require("../utils/i18n");

module.exports = (req: Request, res: Response, next: NextFunction): void => {
  const fromQuery = req.query.lang as string | undefined;

  const fromHeader = req.headers["x-lang"] as string | undefined;

  const fromAcceptLanguage = req.headers["accept-language"]
    ?.slice(0, 2)
    .toLowerCase();

  const candidate = (
    fromQuery ||
    fromHeader ||
    fromAcceptLanguage ||
    ""
  ).toLowerCase();

  req.lang = SUPPORTED_LANGS.includes(candidate) ? candidate : DEFAULT_LANG;

  req.t = (key: string, vars?: Record<string, string | number>) =>
    translate(key, req.lang, vars);

  next();
};
