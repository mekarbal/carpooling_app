import type { Paginated } from "../../shared/api/types";
import type { PublicUser } from "../auth/types";
import type { Trip } from "../trips/types";

export interface Review {
  _id: string;
  rating: number;
  comment?: string;
  createdAt: string;
  author?: Pick<PublicUser, "_id" | "name">;
  trip?: Pick<Trip, "_id" | "departure" | "arrival" | "dateTime">;
}

export type PaginatedReviews = Paginated<Review>;
