import mongoose, { type Document, type Types } from "mongoose";
const { BOOKING_STATUS } = require("../constants/status");

export interface IBooking extends Document {
  trip: Types.ObjectId;
  passenger: Types.ObjectId;
  seatsBooked: number;
  status: "pending" | "confirmed" | "cancelled" | "rejected";
}

const bookingSchema = new mongoose.Schema<IBooking>(
  {
    trip: { type: mongoose.Schema.Types.ObjectId, ref: "Trip", required: true },
    passenger: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    seatsBooked: { type: Number, default: 1, min: 1 },
    status: {
      type: String,
      enum: Object.values(BOOKING_STATUS),
      default: BOOKING_STATUS.PENDING,
    },
  },
  { timestamps: true },
);

bookingSchema.index({ trip: 1, passenger: 1 }, { unique: true });

module.exports = mongoose.model<IBooking>("Booking", bookingSchema);
