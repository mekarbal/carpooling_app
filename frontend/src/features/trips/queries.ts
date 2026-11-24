import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api, { type ApiError } from "../../shared/api/client";
import type { PaginatedTrips, Trip, TripSearchParams } from "./types";

const TRIPS_KEY = "trips";

export const useTripsQuery = (params: TripSearchParams | null) =>
  useQuery<PaginatedTrips>({
    queryKey: [TRIPS_KEY, "search", params],
    queryFn: () => api.get("/trips", { params }).then((res) => res.data),
    enabled: Boolean(params),
    placeholderData: (previous) => previous,
  });

export const useTripQuery = (id?: string) =>
  useQuery<Trip>({
    queryKey: [TRIPS_KEY, id],
    queryFn: () => api.get(`/trips/${id}`).then((res) => res.data),
    enabled: Boolean(id),
  });

export const useMyTripsQuery = () =>
  useQuery<Trip[]>({
    queryKey: [TRIPS_KEY, "mine"],
    queryFn: () => api.get("/trips/mine").then((res) => res.data),
  });

export const useCreateTripMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, ApiError, Record<string, unknown>>({
    mutationFn: (payload) =>
      api.post("/trips", payload).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [TRIPS_KEY] }),
  });
};

export const useCancelTripMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, ApiError, string>({
    mutationFn: (tripId) =>
      api.delete(`/trips/${tripId}`).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [TRIPS_KEY] }),
  });
};

export const useCompleteTripMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, ApiError, string>({
    mutationFn: (tripId) =>
      api.put(`/trips/${tripId}/complete`).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [TRIPS_KEY] }),
  });
};
