import { useLocation, useNavigate, useParams } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import { useAuth } from "../../features/auth/useAuth";
import { useTripQuery } from "../../features/trips/queries";
import { useMyBookingsQuery } from "../../features/bookings/queries";
import ChatBox from "../../features/chat/components/ChatBox";
import ReviewForm from "../../features/reviews/components/ReviewForm";
import BookingBox from "../../features/bookings/components/BookingBox";
import DriverPanel from "../../features/trips/components/DriverPanel";
import DriverReviews from "../../features/reviews/components/DriverReviews";
import TripHero from "../../features/trips/components/TripHero";
import { Panel, Wrap } from "../../shared/ui";
import {
  centeredSpinnerSx,
  linkButtonSx,
  mutedTextSx,
  pageSx,
  panelTitleSx,
} from "../../shared/styles/common";
import { detailLayoutSx } from "./styles";
import { BOOKING_STATUS, TRIP_STATUS } from "../../shared/constants/status";
export default function TripDetails() {
  const { t } = useTranslation();
  const { id } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated } = useAuth();
  const chatWith = (location.state as { chatWith?: string } | null)?.chatWith;
  const { data: trip, isLoading } = useTripQuery(id);

  const { data: myBookings = [] } = useMyBookingsQuery(
    isAuthenticated && Boolean(trip) && trip?.driver._id !== user?.id,
  );

  if (isLoading || !trip)
    return (
      <Box sx={centeredSpinnerSx}>
        <CircularProgress />
      </Box>
    );

  const isDriver = trip.driver._id === user?.id;

  const existingBooking = myBookings.find(
    (booking) => booking.trip._id === trip._id,
  );

  const canReview =
    !isDriver &&
    trip.status === TRIP_STATUS.COMPLETED &&
    existingBooking?.status === BOOKING_STATUS.CONFIRMED;

  return (
    <Wrap sx={pageSx}>
      <Box
        component="button"
        type="button"
        onClick={() => navigate(-1)}
        sx={{ ...linkButtonSx, mt: "22px" }}
      >
        {t("trip.backToResults")}
      </Box>

      <TripHero trip={trip} />

      <Box sx={detailLayoutSx}>
        <Box>
          <DriverPanel driver={trip.driver} />

          {trip.description && (
            <Panel sx={{ mt: 2.25 }}>
              <Typography sx={{ ...panelTitleSx, mb: 1 }}>
                {t("trip.descriptionTitle")}
              </Typography>
              <Typography sx={{ ...mutedTextSx, fontSize: ".92rem" }}>
                {trip.description}
              </Typography>
            </Panel>
          )}

          <Panel sx={{ mt: 2.25 }}>
            <Typography sx={{ ...panelTitleSx, mb: 1.5 }}>
              {t("trip.reviewsAbout", { name: trip.driver.name })}
            </Typography>
            <DriverReviews driverId={trip.driver._id} />
          </Panel>

          {canReview && (
            <Panel sx={{ mt: 2.25 }}>
              <ReviewForm
                tripId={trip._id}
                targetId={trip.driver._id}
                targetName={trip.driver.name}
              />
            </Panel>
          )}
        </Box>

        <Box>
          {!isDriver && (
            <BookingBox
              trip={trip}
              isAuthenticated={isAuthenticated}
              existingBooking={existingBooking}
            />
          )}

          {isAuthenticated && (
            <Panel sx={{ mt: isDriver ? 0 : 2.25 }}>
              <Typography sx={{ ...panelTitleSx, mb: 1.5 }}>
                {isDriver
                  ? t("trip.contactPassenger")
                  : t("trip.contactDriver")}
              </Typography>
              {isDriver && !chatWith ? (
                <Typography sx={{ ...mutedTextSx, fontSize: ".88rem" }}>
                  {t("trip.pickPassengerToChat")}
                </Typography>
              ) : (
                <ChatBox
                  tripId={trip._id}
                  otherUserId={isDriver ? chatWith : trip.driver._id}
                />
              )}
            </Panel>
          )}
        </Box>
      </Box>
    </Wrap>
  );
}
