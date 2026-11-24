import { useDispatch, useSelector } from "react-redux";
import {
  dismissNotification,
  markAllRead,
  selectNotifications,
  selectUnreadCount,
} from "./notificationsSlice";

export function useNotifications() {
  const dispatch = useDispatch();

  const items = useSelector(selectNotifications);
  const unreadCount = useSelector(selectUnreadCount);

  return {
    items,
    unreadCount,
    markAllRead: () => dispatch(markAllRead()),
    dismiss: (id: string) => dispatch(dismissNotification(id)),
  };
}
