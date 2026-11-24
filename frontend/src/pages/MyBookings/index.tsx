import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import PageHeader from "../../shared/ui/PageHeader";
import { Mono, StatusPill, Tabs, Wrap } from "../../shared/ui";
import {
  useMyBookingsQuery,
  useCancelBookingMutation,
} from "../../features/bookings/queries";
import {
  ALL_BOOKINGS_TAB,
  BOOKING_TABS,
} from "../../features/bookings/constants";
import { BOOKING_STATUS } from "../../shared/constants/status";
import { formatDateTime } from "../../shared/utils/format";
import {
  arrowSx,
  centeredSpinnerSx,
  dangerButtonSx,
  metaRowSx,
  miniButtonSx,
  mutedTextSx,
  pageSx,
  routeTitleSx,
} from "../../shared/styles/common";
import {
  bookingListSx,
  bookingPersonNameSx,
  bookingPersonSx,
  bookingRowSx,
  rowActionsSx,
  tabsSpacingSx,
} from "./styles";

export default function MyBookings() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();
  const [tab, setTab] = useState<string>(ALL_BOOKINGS_TAB);

  const { data: bookings = [], isLoading } = useMyBookingsQuery();
  const cancelBooking = useCancelBookingMutation();

  if (isLoading)
    return (
      <Box sx={centeredSpinnerSx}>
        <CircularProgress />
      </Box>
    );

  const countFor = (key: string) =>
    key === ALL_BOOKINGS_TAB
      ? bookings.length
      : bookings.filter((booking) => booking.status === key).length;

  const visibleBookings =
    tab === ALL_BOOKINGS_TAB
      ? bookings
      : bookings.filter((booking) => booking.status === tab);

  return (
    <Wrap sx={pageSx}>
      <PageHeader eyebrow={t("bookings.eyebrow")} title={t("bookings.title")} />

      <Box sx={tabsSpacingSx}>
        <Tabs
          value={tab}
          onChange={setTab}
          items={BOOKING_TABS.map((key) => ({
            key,
            label:
              key === ALL_BOOKINGS_TAB
                ? t("bookings.tabAll")
                : t(`bookings.status.${key}`),
            count: countFor(key),
          }))}
        />
      </Box>

      {visibleBookings.length === 0 && (
        <Typography sx={mutedTextSx}>{t("bookings.empty")}</Typography>
      )}

      <Box sx={bookingListSx}>
        {visibleBookings.map((booking) => (
          <Box key={booking._id} sx={bookingRowSx}>
            <StatusPill status={booking.status}>
              {t(`bookings.status.${booking.status}`)}
            </StatusPill>

            <Box>
              <Box sx={routeTitleSx}>
                <span>{booking.trip.departure.city}</span>
                <Box component="span" sx={arrowSx}>
                  →
                </Box>
                <span>{booking.trip.arrival.city}</span>
              </Box>
              <Box sx={metaRowSx}>
                <span>
                  {formatDateTime(booking.trip.dateTime, i18n.language)}
                </span>
                <span>{t("trip.seats", { count: booking.seatsBooked })}</span>
                <Mono>{booking.trip.price * booking.seatsBooked} DH</Mono>
              </Box>
            </Box>

            <Box sx={bookingPersonSx}>
              <Box component="b" sx={bookingPersonNameSx}>
                {booking.trip.driver?.name}
              </Box>
              {t("trip.driver")}
            </Box>

            <Box sx={rowActionsSx}>
              <Box
                component="button"
                type="button"
                onClick={() => navigate(`/trajets/${booking.trip._id}`)}
                sx={miniButtonSx}
              >
                {t("myTrips.chatButton")}
              </Box>
              {booking.status !== BOOKING_STATUS.CANCELLED &&
                booking.status !== BOOKING_STATUS.REJECTED && (
                  <Box
                    component="button"
                    type="button"
                    disabled={cancelBooking.isPending}
                    onClick={() => cancelBooking.mutate(booking._id)}
                    sx={dangerButtonSx}
                  >
                    {t("bookings.cancelButton")}
                  </Box>
                )}
            </Box>
          </Box>
        ))}
      </Box>
    </Wrap>
  );
}
