import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
export interface NotificationItem {
  id: string;
  type: string;
  tripId?: string;
  data: Record<string, any>;
  read: boolean;
  createdAt: number;
}
interface NotificationsState {
  items: NotificationItem[];
}
const MAX_ITEMS = 20;
const initialState: NotificationsState = { items: [] };

const notificationsSlice = createSlice({
  name: "notifications",
  initialState,
  reducers: {
    addNotification: {
      reducer(state, action: PayloadAction<NotificationItem>) {
        state.items.unshift(action.payload);
        if (state.items.length > MAX_ITEMS) state.items.length = MAX_ITEMS;
      },
      prepare({
        type,
        tripId,
        data,
      }: {
        type: string;
        tripId?: string;
        data: Record<string, any>;
      }) {
        return {
          payload: {
            id: `${Date.now()}-${Math.random().toString(36).slice(2)}`,
            type,
            tripId,
            data,
            read: false,
            createdAt: Date.now(),
          },
        };
      },
    },
    markAllRead: (state) => {
      state.items.forEach((item) => {
        item.read = true;
      });
    },
    dismissNotification: (state, action: PayloadAction<string>) => {
      state.items = state.items.filter((item) => item.id !== action.payload);
    },
  },
});

export const { addNotification, markAllRead, dismissNotification } =
  notificationsSlice.actions;

export const selectNotifications = (state: {
  notifications: NotificationsState;
}) => state.notifications.items;

export const selectUnreadCount = (state: {
  notifications: NotificationsState;
}) => state.notifications.items.filter((item) => !item.read).length;

export default notificationsSlice.reducer;
