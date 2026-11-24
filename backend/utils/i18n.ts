const fr = require("../locales/fr");
const en = require("../locales/en");

type Dictionary = Record<string, string>;

const DICTIONARIES: Record<string, Dictionary> = { fr, en };
const SUPPORTED_LANGS = Object.keys(DICTIONARIES);
const DEFAULT_LANG = "fr";

function translate(
  key: string,
  lang: string = DEFAULT_LANG,
  vars: Record<string, string | number> = {},
): string {
  const dict = DICTIONARIES[lang] || DICTIONARIES[DEFAULT_LANG];

  let text = dict[key] ?? DICTIONARIES[DEFAULT_LANG][key] ?? key;

  Object.entries(vars).forEach(([varName, varValue]) => {
    text = text.replaceAll(`{{${varName}}}`, String(varValue));
  });

  return text;
}

module.exports = { translate, SUPPORTED_LANGS, DEFAULT_LANG };
