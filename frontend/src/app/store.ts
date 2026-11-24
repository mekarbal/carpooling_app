import { configureStore } from "@reduxjs/toolkit";
import authReducer from "../features/auth/authSlice";
import languageReducer from "../features/language/languageSlice";
import notificationsReducer from "../features/notifications/notificationsSlice";
export const store = configureStore({
  reducer: {
    auth: authReducer,
    language: languageReducer,
    notifications: notificationsReducer,
  },
});
export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
