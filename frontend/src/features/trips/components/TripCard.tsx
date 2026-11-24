import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Trip } from "../types";
import { formatShortDateTime } from "../../../shared/utils/format";
import { arrowSx } from "../../../shared/styles/common";
import {
  citiesSx,
  driverCellSx,
  driverNameSx,
  priceColSx,
  priceSx,
  priceUnitSx,
  seeTripSx,
  tripCardSx,
  tripMetaSx,
} from "../styles";
import { InitialsAvatar, Mono, SeatsBadge, Stars } from "../../../shared/ui";

export default function TripCard({ trip }: { trip: Trip }) {
  const { t, i18n } = useTranslation();

  return (
    <Box component={Link} to={`/trajets/${trip._id}`} sx={tripCardSx}>
      <Box sx={driverCellSx}>
        <InitialsAvatar name={trip.driver?.name} />
        <Box>
          <Typography sx={driverNameSx}>{trip.driver?.name}</Typography>
          <Stars rating={trip.driver?.averageRating} />
        </Box>
      </Box>

      <Box sx={{ minWidth: 0 }}>
        <Box sx={citiesSx}>
          <span>{trip.departure.city}</span>
          <span>{trip.arrival.city}</span>
        </Box>
        <Box sx={tripMetaSx}>
          <span>{formatShortDateTime(trip.dateTime, i18n.language)}</span>
          <SeatsBadge low={trip.availableSeats <= 1}>
            {t("trip.seats", { count: trip.availableSeats })}
          </SeatsBadge>
        </Box>
      </Box>

      <Box sx={priceColSx}>
        <Typography sx={priceSx}>
          <Mono>{trip.price}</Mono>{" "}
          <Box component="span" sx={priceUnitSx}>
            DH
          </Box>
        </Typography>
        <Box component="span" sx={seeTripSx}>
          {t("trip.seeTrip")}
        </Box>
      </Box>
    </Box>
  );
}
