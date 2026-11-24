import { BOOKING_STATUS } from "../../shared/constants/status";

export const ALL_BOOKINGS_TAB = "all";

export const BOOKING_TABS = [
  ALL_BOOKINGS_TAB,
  BOOKING_STATUS.PENDING,
  BOOKING_STATUS.CONFIRMED,
  BOOKING_STATUS.REJECTED,
  BOOKING_STATUS.CANCELLED,
] as const;
