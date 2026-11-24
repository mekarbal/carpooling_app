import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import PageHeader from "../../shared/ui/PageHeader";
import TripBlock from "../../features/trips/components/TripBlock";
import { Wrap } from "../../shared/ui";
import { useMyTripsQuery } from "../../features/trips/queries";
import {
  centeredSpinnerSx,
  mutedTextSx,
  pageSx,
} from "../../shared/styles/common";
import { tripListSx } from "../../features/trips/styles";
export default function MyTrips() {
  const { t } = useTranslation();
  const { data: trips = [], isLoading } = useMyTripsQuery();

  if (isLoading)
    return (
      <Box sx={centeredSpinnerSx}>
        <CircularProgress />
      </Box>
    );
  return (
    <Wrap sx={pageSx}>
      <PageHeader eyebrow={t("myTrips.eyebrow")} title={t("myTrips.title")} />

      {trips.length === 0 && (
        <Typography sx={{ ...mutedTextSx, mt: 3 }}>
          {t("myTrips.empty")}
        </Typography>
      )}

      <Box sx={tripListSx}>
        {trips.map((trip) => (
          <TripBlock key={trip._id} trip={trip} />
        ))}
      </Box>
    </Wrap>
  );
}
