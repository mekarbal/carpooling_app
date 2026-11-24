import { useEffect, useRef } from "react";
import { getSocket } from "../api/socket";
import { useAuth } from "../../features/auth/useAuth";

export function useSocket() {
  const { isAuthenticated } = useAuth();

  const socketRef = useRef<ReturnType<typeof getSocket>>(null);

  useEffect(() => {
    socketRef.current = isAuthenticated ? getSocket() : null;
  }, [isAuthenticated]);

  return socketRef.current ?? getSocket();
}
