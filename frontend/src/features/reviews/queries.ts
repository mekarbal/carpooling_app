import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api, { type ApiError } from "../../shared/api/client";
import type { PaginatedReviews, Review } from "./types";
const REVIEWS_KEY = "reviews";

export const useUserReviewsQuery = (
  userId: string | undefined,
  page: number,
  limit: number,
) =>
  useQuery<PaginatedReviews>({
    queryKey: [REVIEWS_KEY, "user", userId, page, limit],
    queryFn: () =>
      api
        .get(`/reviews/user/${userId}`, { params: { page, limit } })
        .then((res) => res.data),
    enabled: Boolean(userId),
    placeholderData: (previous) => previous,
  });

export const useMyReviewQuery = (tripId?: string, targetId?: string) =>
  useQuery<Review | null>({
    queryKey: [REVIEWS_KEY, "mine", tripId, targetId],
    queryFn: () =>
      api
        .get("/reviews/mine", { params: { tripId, targetId } })
        .then((res) => res.data),
    enabled: Boolean(tripId && targetId),
  });

export const useCreateReviewMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<
    unknown,
    ApiError,
    {
      tripId: string;
      targetId: string;
      rating: number;
      comment?: string;
    }
  >({
    mutationFn: ({ tripId, targetId, rating, comment }) =>
      api
        .post("/reviews", { tripId, targetId, rating, comment })
        .then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: [REVIEWS_KEY] }),
  });
};
