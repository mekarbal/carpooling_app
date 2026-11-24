import axios, { type AxiosError } from "axios";
import { getCurrentLanguage } from "../../i18n/language";

export type ApiError = AxiosError<{
  message?: string;
  errors?: string[];
}>;

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");

  if (token) config.headers.Authorization = `Bearer ${token}`;
  config.headers["X-Lang"] = getCurrentLanguage();

  return config;
});

api.interceptors.response.use(
  (res) => res,
  (err) => {
    if (err.response?.status === 401) {
      localStorage.removeItem("token");
    }

    return Promise.reject(err);
  },
);

export default api;
