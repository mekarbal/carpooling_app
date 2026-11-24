import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api, { type ApiError } from "../../shared/api/client";
import type { PassengerBooking, TripBooking } from "./types";

const BOOKINGS_KEY = "bookings";
const TRIPS_KEY = "trips";

export const useMyBookingsQuery = (enabled: boolean = true) =>
  useQuery<PassengerBooking[]>({
    queryKey: [BOOKINGS_KEY, "mine"],
    queryFn: () => api.get("/bookings/mine").then((res) => res.data),
    enabled,
  });

export const useTripBookingsQuery = (tripId?: string) =>
  useQuery<TripBooking[]>({
    queryKey: [BOOKINGS_KEY, "trip", tripId],
    queryFn: () => api.get(`/bookings/trip/${tripId}`).then((res) => res.data),
    enabled: Boolean(tripId),
  });

export const useCreateBookingMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<
    unknown,
    ApiError,
    {
      tripId: string;
      seatsBooked?: number;
    }
  >({
    mutationFn: ({ tripId, seatsBooked }) =>
      api.post("/bookings", { tripId, seatsBooked }).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BOOKINGS_KEY] });
      queryClient.invalidateQueries({ queryKey: [TRIPS_KEY] });
    },
  });
};

export const useConfirmBookingMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, ApiError, string>({
    mutationFn: (bookingId) =>
      api.put(`/bookings/${bookingId}/confirm`).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BOOKINGS_KEY] });
      queryClient.invalidateQueries({ queryKey: [TRIPS_KEY] });
    },
  });
};

export const useCancelBookingMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, ApiError, string>({
    mutationFn: (bookingId) =>
      api.put(`/bookings/${bookingId}/cancel`).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BOOKINGS_KEY] });
      queryClient.invalidateQueries({ queryKey: [TRIPS_KEY] });
    },
  });
};

export const useRejectBookingMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<unknown, ApiError, string>({
    mutationFn: (bookingId) =>
      api.put(`/bookings/${bookingId}/reject`).then((res) => res.data),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: [BOOKINGS_KEY] });
      queryClient.invalidateQueries({ queryKey: [TRIPS_KEY] });
    },
  });
};
