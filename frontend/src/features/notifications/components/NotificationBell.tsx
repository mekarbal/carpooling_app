import { useState, type MouseEvent } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import type { TFunction } from "i18next";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import Typography from "@mui/material/Typography";
import Divider from "@mui/material/Divider";
import NotificationsIcon from "@mui/icons-material/Notifications";
import { useNotifications } from "../useNotifications";
import { SOCKET_EVENTS } from "../../../shared/constants/socketEvents";
import type { NotificationItem } from "../notificationsSlice";

const TRIP_CITY_EVENT_KEYS: Record<string, string> = {
  [SOCKET_EVENTS.NEW_BOOKING]: "notifications.newBooking",
  [SOCKET_EVENTS.BOOKING_CONFIRMED]: "notifications.bookingConfirmed",
  [SOCKET_EVENTS.BOOKING_CANCELLED]: "notifications.bookingCancelled",
  [SOCKET_EVENTS.BOOKING_REJECTED]: "notifications.bookingRejected",
  [SOCKET_EVENTS.TRIP_COMPLETED]: "notifications.tripCompleted",
  [SOCKET_EVENTS.TRIP_CANCELLED]: "notifications.tripCancelled",
};

function notificationText(t: TFunction, item: NotificationItem) {
  if (item.type === SOCKET_EVENTS.NEW_MESSAGE) {
    return t("notifications.newMessage", { content: item.data.content });
  }

  if (item.type === SOCKET_EVENTS.REVIEW_RECEIVED) {
    return t("notifications.reviewReceived", { rating: item.data.rating });
  }

  const key = TRIP_CITY_EVENT_KEYS[item.type];
  if (!key) return null;

  return t(key, {
    departure: item.data.departureCity,
    arrival: item.data.arrivalCity,
  });
}

const CHAT_PARTNER_FIELD: Record<string, string> = {
  [SOCKET_EVENTS.NEW_MESSAGE]: "sender",
  [SOCKET_EVENTS.NEW_BOOKING]: "passengerId",
  [SOCKET_EVENTS.BOOKING_CONFIRMED]: "driverId",
  [SOCKET_EVENTS.BOOKING_CANCELLED]: "passengerId",
  [SOCKET_EVENTS.BOOKING_REJECTED]: "driverId",
  [SOCKET_EVENTS.REVIEW_RECEIVED]: "authorId",
};

function chatPartnerId(item: NotificationItem) {
  const field = CHAT_PARTNER_FIELD[item.type];

  return field ? item.data[field] : null;
}

export default function NotificationBell() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);

  const { items, unreadCount, markAllRead, dismiss } = useNotifications();

  const handleOpen = (event: MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
    markAllRead();
  };

  const handleClose = () => setAnchorEl(null);

  const handleItemClick = (item: NotificationItem) => {
    dismiss(item.id);
    handleClose();

    if (item.tripId) {
      navigate(`/trajets/${item.tripId}`, {
        state: { chatWith: chatPartnerId(item) },
      });
    }
  };

  return (
    <>
      <IconButton color="inherit" onClick={handleOpen}>
        <Badge
          badgeContent={unreadCount}
          color="error"
          invisible={unreadCount === 0}
        >
          <NotificationsIcon />
        </Badge>
      </IconButton>
      <Menu anchorEl={anchorEl} open={Boolean(anchorEl)} onClose={handleClose}>
        <Typography variant="subtitle2" sx={{ px: 2, py: 1 }}>
          {t("notifications.title")}
        </Typography>
        <Divider />
        {items.length === 0 && (
          <MenuItem disabled>{t("notifications.empty")}</MenuItem>
        )}
        {items.map((item) => (
          <MenuItem
            key={item.id}
            onClick={() => handleItemClick(item)}
            sx={{ maxWidth: 320 }}
          >
            <Typography variant="body2" noWrap>
              {notificationText(t, item)}
            </Typography>
          </MenuItem>
        ))}
      </Menu>
    </>
  );
}
