import mongoose, { type Document, type Types } from "mongoose";
const { TRIP_STATUS } = require("../constants/status");

export interface IPlace {
  city: string;
  lat?: number;
  lng?: number;
}

export interface ITrip extends Document {
  driver: Types.ObjectId;
  departure: IPlace;
  arrival: IPlace;
  dateTime: Date;
  availableSeats: number;
  price: number;
  description: string;
  status: "active" | "full" | "completed" | "cancelled";
}

const tripSchema = new mongoose.Schema<ITrip>(
  {
    driver: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    departure: {
      city: { type: String, required: true },
      lat: { type: Number },
      lng: { type: Number },
    },
    arrival: {
      city: { type: String, required: true },
      lat: { type: Number },
      lng: { type: Number },
    },
    dateTime: { type: Date, required: true },
    availableSeats: { type: Number, required: true, min: 0 },
    price: { type: Number, required: true, min: 0 },
    description: { type: String, default: "" },
    status: {
      type: String,
      enum: Object.values(TRIP_STATUS),
      default: TRIP_STATUS.ACTIVE,
    },
  },
  { timestamps: true },
);

module.exports = mongoose.model<ITrip>("Trip", tripSchema);
