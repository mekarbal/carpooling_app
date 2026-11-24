import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import type { PublicUser } from "../../auth/types";
import { starString } from "../../../shared/utils/format";
import { mutedTextSx, panelTitleSx } from "../../../shared/styles/common";
import {
  driverTitleSx,
  driverRowSx,
  driverStarsSx,
  vehicleChipSx,
} from "../styles";
import { InitialsAvatar, Panel } from "../../../shared/ui";

export default function DriverPanel({ driver }: { driver: PublicUser }) {
  const { t } = useTranslation();

  return (
    <Panel>
      <Typography sx={{ ...panelTitleSx, mb: 1.5 }}>
        {t("trip.driver")}
      </Typography>
      <Box sx={driverRowSx}>
        <InitialsAvatar name={driver.name} size={54} />
        <Box>
          <Typography sx={driverTitleSx}>{driver.name}</Typography>
          <Box sx={driverStarsSx}>
            {starString(driver.averageRating)}{" "}
            <Box component="span" sx={mutedTextSx}>
              {driver.averageRating || 0}
            </Box>
          </Box>
        </Box>
      </Box>
      {driver.vehicle?.brand && (
        <Box sx={vehicleChipSx}>
          {t("trip.vehicle", {
            brand: driver.vehicle.brand,
            model: driver.vehicle.model,
            color: driver.vehicle.color,
          })}
        </Box>
      )}
    </Panel>
  );
}
