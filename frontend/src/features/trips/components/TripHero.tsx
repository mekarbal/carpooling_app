import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { Trip } from "../types";
import { formatDateTime } from "../../../shared/utils/format";
import { tokens } from "../../../shared/styles/tokens";
import {
  routeConnectorSx,
  routeHeroSx,
  routeLineSx,
  routeStatusSx,
  routeSubSx,
} from "../styles";

export default function TripHero({ trip }: { trip: Trip }) {
  const { t, i18n } = useTranslation();

  const vehicle = trip.driver.vehicle;

  return (
    <Box sx={routeHeroSx}>
      <Typography sx={routeStatusSx}>
        {t(`trip.status.${trip.status}`)}{" "}
        {t("trip.availableSeats", { count: trip.availableSeats })}
      </Typography>
      <Box sx={routeLineSx}>
        <span>{trip.departure.city}</span>
        <Box
          component="svg"
          viewBox="0 0 200 14"
          preserveAspectRatio="none"
          sx={routeConnectorSx}
        >
          <line
            x1="2"
            y1="7"
            x2="198"
            y2="7"
            stroke={tokens.accent}
            strokeWidth="2"
            strokeDasharray="6 6"
          />
          <circle cx="2" cy="7" r="4" fill={tokens.teal} />
          <circle cx="198" cy="7" r="4" fill={tokens.accent} />
        </Box>
        <span>{trip.arrival.city}</span>
      </Box>
      <Box sx={routeSubSx}>
        <span>{formatDateTime(trip.dateTime, i18n.language)}</span>
        {vehicle?.brand && (
          <span>
            {vehicle.brand} {vehicle.model}
          </span>
        )}
      </Box>
    </Box>
  );
}
