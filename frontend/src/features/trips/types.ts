import type { Paginated } from "../../shared/api/types";
import type { TripStatus } from "../../shared/constants/status";
import type { PublicUser } from "../auth/types";

export interface Place {
  city: string;
  lat?: number;
  lng?: number;
}

export interface Trip {
  _id: string;
  driver: PublicUser;
  departure: Place;
  arrival: Place;
  dateTime: string;
  availableSeats: number;
  price: number;
  description?: string;
  status: TripStatus;
}

export const TRIP_SORT_KEYS = ["time", "price", "rating"] as const;
export type TripSortKey = (typeof TRIP_SORT_KEYS)[number];

export interface TripSearchParams {
  departure?: string;
  arrival?: string;
  date?: string;
  sort: TripSortKey;
  page: number;
  limit: number;
}

export type PaginatedTrips = Paginated<Trip>;
