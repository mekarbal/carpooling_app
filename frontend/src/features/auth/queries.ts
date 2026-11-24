import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import api, { type ApiError } from "../../shared/api/client";
import type { AuthUser } from "./authSlice";

interface AuthResponse {
  token: string;
  user: AuthUser;
}

export interface MeResponse {
  _id: string;
  name: string;
  email: string;
  phone?: string;
  profilePhoto: string;
  vehicle?: {
    brand?: string;
    model?: string;
    color?: string;
    plateNumber?: string;
  };
  averageRating: number;
  reviewCount: number;
}

export const useLoginMutation = () =>
  useMutation<
    AuthResponse,
    ApiError,
    {
      email: string;
      password: string;
    }
  >({
    mutationFn: ({ email, password }) =>
      api.post("/auth/login", { email, password }).then((res) => res.data),
  });

export const useRegisterMutation = () =>
  useMutation<
    AuthResponse,
    ApiError,
    {
      name: string;
      email: string;
      password: string;
      phone?: string;
    }
  >({
    mutationFn: (payload) =>
      api.post("/auth/register", payload).then((res) => res.data),
  });

export const useMeQuery = (enabled?: boolean) =>
  useQuery<MeResponse>({
    queryKey: ["me"],
    queryFn: () => api.get("/auth/me").then((res) => res.data),
    enabled,
    retry: false,
  });

export const useUpdateMeMutation = () => {
  const queryClient = useQueryClient();

  return useMutation<MeResponse, ApiError, Record<string, unknown>>({
    mutationFn: (payload) =>
      api.put("/auth/me", payload).then((res) => res.data),
    onSuccess: () => queryClient.invalidateQueries({ queryKey: ["me"] }),
  });
};
