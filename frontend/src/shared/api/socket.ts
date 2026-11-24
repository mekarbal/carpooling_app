import { io, type Socket } from "socket.io-client";
import { getCurrentLanguage } from "../../i18n/language";

let socket: Socket | null = null;

export const getSocket = (): Socket | null => {
  const token = localStorage.getItem("token");

  if (!token) return null;

  if (!socket) {
    socket = io(import.meta.env.VITE_SOCKET_URL, {
      auth: { token, lang: getCurrentLanguage() },
    });
  }

  return socket;
};

export const disconnectSocket = (): void => {
  if (socket) {
    socket.disconnect();
    socket = null;
  }
};
