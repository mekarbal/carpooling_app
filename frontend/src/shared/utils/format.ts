const MAX_STARS = 5;

export function formatDateTime(value: string, locale: string) {
  return new Date(value).toLocaleString(locale);
}

export function formatShortDateTime(value: string, locale: string) {
  return new Date(value).toLocaleString(locale, {
    dateStyle: "medium",
    timeStyle: "short",
  });
}

export function formatDate(value: string, locale: string) {
  return new Date(value).toLocaleDateString(locale);
}

export function formatTime(value: string, locale: string) {
  return new Date(value).toLocaleTimeString(locale, {
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function starString(rating?: number) {
  const filled = Math.min(MAX_STARS, Math.round(rating || 0));
  return "★".repeat(filled) + "☆".repeat(MAX_STARS - filled);
}
