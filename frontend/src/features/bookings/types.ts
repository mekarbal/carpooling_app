import type { BookingStatus } from "../../shared/constants/status";
import type { PublicUser } from "../auth/types";
import type { Trip } from "../trips/types";

export interface PassengerBooking {
  _id: string;
  trip: Trip;
  passenger: string;
  seatsBooked: number;
  status: BookingStatus;
}

export interface TripBooking {
  _id: string;
  trip: string;
  passenger: Pick<PublicUser, "_id" | "name" | "averageRating">;
  seatsBooked: number;
  status: BookingStatus;
}
