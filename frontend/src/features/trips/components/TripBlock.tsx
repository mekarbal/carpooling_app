import { useState } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import type { Trip } from "../types";
import { useCancelTripMutation, useCompleteTripMutation } from "../queries";
import { useTripBookingsQuery } from "../../bookings/queries";
import { TRIP_STATUS } from "../../../shared/constants/status";
import { formatDateTime } from "../../../shared/utils/format";
import {
  arrowSx,
  dangerButtonSx,
  miniButtonSx,
  mutedTextSx,
  routeTitleSx,
} from "../../../shared/styles/common";
import {
  chevronSx,
  passengersPanelSx,
  passengersTitleSx,
  tripActionsSx,
  tripBlockSx,
  tripDateSx,
  tripHeaderSx,
  tripSeatsSx,
} from "../styles";
import PassengerRow from "../../bookings/components/PassengerRow";
import { Mono, StatusPill } from "../../../shared/ui";

function Passengers({
  tripId,
  tripStatus,
}: {
  tripId: string;
  tripStatus: string;
}) {
  const { t } = useTranslation();

  const { data: bookings = [], isLoading } = useTripBookingsQuery(tripId);

  if (isLoading) return <CircularProgress size={20} />;

  return (
    <Box sx={passengersPanelSx}>
      <Typography sx={passengersTitleSx}>
        {t("myTrips.bookingsCount", { count: bookings.length })}
      </Typography>
      {bookings.length === 0 ? (
        <Typography sx={{ ...mutedTextSx, fontSize: ".86rem" }}>
          {t("myTrips.noBookings")}
        </Typography>
      ) : (
        bookings.map((booking) => (
          <PassengerRow
            key={booking._id}
            booking={booking}
            tripId={tripId}
            tripStatus={tripStatus}
          />
        ))
      )}
    </Box>
  );
}

export default function TripBlock({ trip }: { trip: Trip }) {
  const { t, i18n } = useTranslation();
  const [open, setOpen] = useState(false);

  const completeTrip = useCompleteTripMutation();
  const cancelTrip = useCancelTripMutation();

  const isOngoing =
    trip.status === TRIP_STATUS.ACTIVE || trip.status === TRIP_STATUS.FULL;

  return (
    <Box sx={tripBlockSx}>
      <Box
        component="button"
        type="button"
        onClick={() => setOpen((value) => !value)}
        sx={tripHeaderSx}
      >
        <StatusPill status={trip.status}>
          {t(`trip.status.${trip.status}`)}
        </StatusPill>
        <Box>
          <Box sx={routeTitleSx}>
            <span>{trip.departure.city}</span>
            <Box component="span" sx={arrowSx}>
              →
            </Box>
            <span>{trip.arrival.city}</span>
          </Box>
          <Typography sx={tripDateSx}>
            {formatDateTime(trip.dateTime, i18n.language)}
          </Typography>
        </Box>
        <Mono sx={tripSeatsSx}>
          {t("trip.seats", { count: trip.availableSeats })}
        </Mono>
      </Box>

      {isOngoing && (
        <Box sx={tripActionsSx}>
          <Box
            component="button"
            type="button"
            disabled={completeTrip.isPending}
            onClick={() => completeTrip.mutate(trip._id)}
            sx={miniButtonSx}
          >
            {t("myTrips.completeButton")}
          </Box>
          <Box
            component="button"
            type="button"
            disabled={cancelTrip.isPending}
            onClick={() => {
              if (window.confirm(t("myTrips.cancelConfirm")))
                cancelTrip.mutate(trip._id);
            }}
            sx={dangerButtonSx}
          >
            {t("myTrips.cancelButton")}
          </Box>
        </Box>
      )}

      {open && <Passengers tripId={trip._id} tripStatus={trip.status} />}
    </Box>
  );
}
