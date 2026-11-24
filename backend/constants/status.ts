const TRIP_STATUS = {
  ACTIVE: "active",
  FULL: "full",
  COMPLETED: "completed",
  CANCELLED: "cancelled",
} as const;

const BOOKING_STATUS = {
  PENDING: "pending",
  CONFIRMED: "confirmed",
  CANCELLED: "cancelled",
  REJECTED: "rejected",
} as const;

export type TripStatus = (typeof TRIP_STATUS)[keyof typeof TRIP_STATUS];

export type BookingStatus =
  (typeof BOOKING_STATUS)[keyof typeof BOOKING_STATUS];

module.exports = { TRIP_STATUS, BOOKING_STATUS };
