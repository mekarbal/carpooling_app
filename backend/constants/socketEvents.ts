const SOCKET_EVENTS = {
  NEW_MESSAGE: "new_message",
  MESSAGE_SENT: "message_sent",
  MESSAGE_ERROR: "message_error",
  SEND_MESSAGE: "send_message",
  NEW_BOOKING: "new_booking",
  BOOKING_CONFIRMED: "booking_confirmed",
  BOOKING_CANCELLED: "booking_cancelled",
  BOOKING_REJECTED: "booking_rejected",
  TRIP_COMPLETED: "trip_completed",
  TRIP_CANCELLED: "trip_cancelled",
  REVIEW_RECEIVED: "review_received",
} as const;

export type SocketEvent = (typeof SOCKET_EVENTS)[keyof typeof SOCKET_EVENTS];

module.exports = SOCKET_EVENTS;
