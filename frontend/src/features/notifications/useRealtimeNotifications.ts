import { useEffect } from "react";
import { useDispatch } from "react-redux";
import { useSocket } from "../../shared/hooks/useSocket";
import { addNotification } from "./notificationsSlice";
import { SOCKET_EVENTS } from "../../shared/constants/socketEvents";

const NOTIFICATION_EVENTS = [
  SOCKET_EVENTS.NEW_BOOKING,
  SOCKET_EVENTS.BOOKING_CONFIRMED,
  SOCKET_EVENTS.BOOKING_CANCELLED,
  SOCKET_EVENTS.BOOKING_REJECTED,
  SOCKET_EVENTS.TRIP_COMPLETED,
  SOCKET_EVENTS.TRIP_CANCELLED,
  SOCKET_EVENTS.REVIEW_RECEIVED,
];

export function useRealtimeNotifications() {
  const dispatch = useDispatch();
  const socket = useSocket();

  useEffect(() => {
    if (!socket) return;

    const onNewMessage = (msg: any) => {
      dispatch(
        addNotification({
          type: SOCKET_EVENTS.NEW_MESSAGE,
          tripId: msg.trip,
          data: msg,
        }),
      );
    };

    socket.on(SOCKET_EVENTS.NEW_MESSAGE, onNewMessage);

    const listeners = NOTIFICATION_EVENTS.map((type) => {
      const handler = (payload: any) =>
        dispatch(
          addNotification({ type, tripId: payload.tripId, data: payload }),
        );

      socket.on(type, handler);

      return [type, handler] as const;
    });

    return () => {
      socket.off(SOCKET_EVENTS.NEW_MESSAGE, onNewMessage);
      listeners.forEach(([type, handler]) => socket.off(type, handler));
    };
  }, [socket, dispatch]);
}
