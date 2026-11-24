import { useState } from "react";
import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Trip } from "../../trips/types";
import type { PassengerBooking } from "../types";
import { useCreateBookingMutation } from "../queries";
import { BOOKING_STATUS, TRIP_STATUS } from "../../../shared/constants/status";
import {
  errorAlertSx,
  infoAlertSx,
  successAlertSx,
} from "../../../shared/styles/common";
import {
  bookButtonSx,
  bookLinkSx,
  bookPriceSx,
  bookPriceUnitSx,
  seatsLeftSx,
  stepperButtonSx,
  stepperSx,
} from "../styles";
import { Mono, Panel, StatusPill } from "../../../shared/ui";
interface BookingBoxProps {
  trip: Trip;
  isAuthenticated: boolean;
  existingBooking?: PassengerBooking;
}
export default function BookingBox({
  trip,
  isAuthenticated,
  existingBooking,
}: BookingBoxProps) {
  const { t } = useTranslation();
  const [seats, setSeats] = useState(1);

  const createBooking = useCreateBookingMutation();

  const maxSeats = Math.max(1, trip.availableSeats);

  const hasActiveBooking =
    existingBooking && existingBooking.status !== BOOKING_STATUS.CANCELLED;

  const isBookable = trip.status === TRIP_STATUS.ACTIVE;

  const canBook =
    isAuthenticated &&
    !hasActiveBooking &&
    !createBooking.isSuccess &&
    isBookable;

  return (
    <Panel>
      <Typography sx={bookPriceSx}>
        {trip.price}{" "}
        <Box component="span" sx={bookPriceUnitSx}>
          {t("trip.perSeat")}
        </Box>
      </Typography>

      {canBook && (
        <>
          <Box sx={stepperSx}>
            <Box
              component="button"
              type="button"
              aria-label="-"
              disabled={seats <= 1}
              onClick={() => setSeats((value) => Math.max(1, value - 1))}
              sx={stepperButtonSx}
            >
              -
            </Box>
            <Mono>{t("trip.seats", { count: seats })}</Mono>
            <Box
              component="button"
              type="button"
              aria-label="+"
              disabled={seats >= maxSeats}
              onClick={() => setSeats((value) => Math.min(maxSeats, value + 1))}
              sx={stepperButtonSx}
            >
              +
            </Box>
          </Box>
          <Box
            component="button"
            type="button"
            disabled={createBooking.isPending}
            onClick={() =>
              createBooking.mutate({ tripId: trip._id, seatsBooked: seats })
            }
            sx={bookButtonSx}
          >
            {createBooking.isPending
              ? t("trip.booking")
              : `${t("trip.bookButton")}  ${seats * trip.price} DH`}
          </Box>
          <Typography sx={seatsLeftSx}>
            {t("trip.seatsLeft", { count: trip.availableSeats })}
          </Typography>
        </>
      )}

      {!isAuthenticated && isBookable && (
        <>
          <Box component={Link} to="/connexion" sx={bookLinkSx}>
            {t("trip.loginToBook")}
          </Box>
          <Typography sx={seatsLeftSx}>
            {t("trip.seatsLeft", { count: trip.availableSeats })}
          </Typography>
        </>
      )}

      {hasActiveBooking && !createBooking.isSuccess && (
        <Box sx={infoAlertSx}>
          {existingBooking.status === BOOKING_STATUS.REJECTED
            ? t("trip.bookingRejectedInfo")
            : t("trip.alreadyBookedStatus", {
                status: t(`bookings.status.${existingBooking.status}`),
              })}
        </Box>
      )}
      {createBooking.isSuccess && (
        <Box sx={successAlertSx}>{t("trip.bookingSuccess")}</Box>
      )}
      {createBooking.isError && (
        <Box sx={errorAlertSx}>
          {createBooking.error?.response?.data?.message ||
            t("trip.bookingError")}
        </Box>
      )}
      {!isBookable && !hasActiveBooking && !createBooking.isSuccess && (
        <Box sx={infoAlertSx}>
          <StatusPill status={trip.status}>
            {t(`trip.status.${trip.status}`)}
          </StatusPill>
        </Box>
      )}
    </Panel>
  );
}
