import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import Box from "@mui/material/Box";
import type { TripBooking } from "../types";
import {
  useConfirmBookingMutation,
  useRejectBookingMutation,
} from "../queries";
import { BOOKING_STATUS, TRIP_STATUS } from "../../../shared/constants/status";
import {
  confirmButtonSx,
  dangerButtonSx,
  miniButtonSx,
} from "../../../shared/styles/common";
import {
  passengerBorderSx,
  passengerNameSx,
  passengerRatingSx,
  passengerRowSx,
  passengerSeatsSx,
} from "../styles";
import ReviewForm from "../../reviews/components/ReviewForm";
import { InitialsAvatar, Mono, StatusPill } from "../../../shared/ui";
interface PassengerRowProps {
  booking: TripBooking;
  tripId: string;
  tripStatus: string;
}

export default function PassengerRow({
  booking,
  tripId,
  tripStatus,
}: PassengerRowProps) {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const confirmBooking = useConfirmBookingMutation();
  const rejectBooking = useRejectBookingMutation();
  const isDeciding = confirmBooking.isPending || rejectBooking.isPending;

  const canReview =
    tripStatus === TRIP_STATUS.COMPLETED &&
    booking.status === BOOKING_STATUS.CONFIRMED;

  return (
    <Box sx={passengerBorderSx}>
      <Box sx={passengerRowSx}>
        <InitialsAvatar name={booking.passenger?.name} size={34} />
        <Box>
          <Box component="b" sx={passengerNameSx}>
            {booking.passenger?.name}
          </Box>
          <Box component="span" sx={passengerRatingSx}>
            {booking.passenger?.averageRating || 0}
          </Box>
        </Box>
        <Mono sx={passengerSeatsSx}>
          {t("trip.seats", { count: booking.seatsBooked })}
        </Mono>
        {booking.status === BOOKING_STATUS.PENDING ? (
          <Box sx={{ display: "flex", gap: 1 }}>
            <Box
              component="button"
              type="button"
              disabled={isDeciding}
              onClick={() => confirmBooking.mutate(booking._id)}
              sx={confirmButtonSx}
            >
              {t("myTrips.confirmButton")}
            </Box>
            <Box
              component="button"
              type="button"
              disabled={isDeciding}
              onClick={() => rejectBooking.mutate(booking._id)}
              sx={dangerButtonSx}
            >
              {t("myTrips.rejectButton")}
            </Box>
          </Box>
        ) : (
          <StatusPill status={booking.status}>
            {t(`bookings.status.${booking.status}`)}
          </StatusPill>
        )}
        <Box
          component="button"
          type="button"
          onClick={() =>
            navigate(`/trajets/${tripId}`, {
              state: { chatWith: booking.passenger?._id },
            })
          }
          sx={miniButtonSx}
        >
          {t("myTrips.chatButton")}
        </Box>
      </Box>
      {canReview && (
        <Box sx={{ pb: 1.5 }}>
          <ReviewForm
            tripId={tripId}
            targetId={booking.passenger._id}
            targetName={booking.passenger.name}
          />
        </Box>
      )}
    </Box>
  );
}
