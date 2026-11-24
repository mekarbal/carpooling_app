export const DEFAULT_PAGE = 1;
export const DEFAULT_LIMIT = 5;
export const MAX_LIMIT = 50;

export const TRIP_SORTS = {
  time: { dateTime: 1 },
  price: { price: 1 },
  rating: { "driver.averageRating": -1 },
} as const;

export type TripSortKey = keyof typeof TRIP_SORTS;

export const TRIP_SORT_KEYS = Object.keys(TRIP_SORTS) as TripSortKey[];

export const DEFAULT_TRIP_SORT: TripSortKey = "time";
