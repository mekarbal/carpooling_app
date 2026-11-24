import { useEffect, useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Switch from "@mui/material/Switch";
import FormControlLabel from "@mui/material/FormControlLabel";
import FormField from "../../../shared/ui/FormField";
import { Panel } from "../../../shared/ui";
import { useAuth } from "../../../features/auth/useAuth";
import type { MeResponse } from "../../../features/auth/queries";
import { useMyTripsQuery } from "../../../features/trips/queries";
import { buildProfileSchema } from "../../../features/auth/schemas";
import {
  errorAlertSx,
  mutedTextSx,
  primaryButtonSx,
  successAlertSx,
  twoColumnGridSx,
} from "../../../shared/styles/common";
import { vehicleSectionSx } from "../styles";

interface ProfileValues {
  name: string;
  phone?: string;
  vehicle?: {
    brand?: string;
    model?: string;
    color?: string;
    plateNumber?: string;
  };
}

export default function ProfileDetailsForm({ me }: { me: MeResponse }) {
  const { t } = useTranslation();
  const {
    updateProfile,
    isUpdatingProfile,
    updateProfileError,
    updateProfileSuccess,
  } = useAuth();
  const { data: myTrips = [] } = useMyTripsQuery();
  const profileSchema = useMemo(() => buildProfileSchema(t), [t]);
  const [showVehicle, setShowVehicle] = useState(false);

  const { control, handleSubmit, reset } = useForm({
    resolver: yupResolver(profileSchema),
    defaultValues: {
      name: "",
      phone: "",
      vehicle: { brand: "", model: "", color: "", plateNumber: "" },
    },
  });

  useEffect(() => {
    reset({
      name: me.name || "",
      phone: me.phone || "",
      vehicle: {
        brand: me.vehicle?.brand || "",
        model: me.vehicle?.model || "",
        color: me.vehicle?.color || "",
        plateNumber: me.vehicle?.plateNumber || "",
      },
    });
    const hasVehicleData = Boolean(
      me.vehicle?.brand ||
      me.vehicle?.model ||
      me.vehicle?.color ||
      me.vehicle?.plateNumber,
    );
    setShowVehicle(hasVehicleData || myTrips.length > 0);
  }, [me, myTrips.length, reset]);

  const onSubmit = ({ vehicle, ...rest }: ProfileValues) =>
    updateProfile(showVehicle ? { ...rest, vehicle } : rest);

  return (
    <Panel component="form" onSubmit={handleSubmit(onSubmit)}>
      <Box sx={twoColumnGridSx}>
        <FormField name="name" control={control} label={t("auth.name")} />
        <FormField name="phone" control={control} label={t("auth.phone")} />
      </Box>

      <Box sx={vehicleSectionSx}>
        <FormControlLabel
          control={
            <Switch
              checked={showVehicle}
              onChange={(event) => setShowVehicle(event.target.checked)}
              color="secondary"
            />
          }
          label={t("profile.driverToggle")}
        />
        <Typography sx={{ ...mutedTextSx, fontSize: ".78rem", mb: 1.5 }}>
          {t("profile.driverToggleHint")}
        </Typography>
      </Box>

      {showVehicle && (
        <Box sx={twoColumnGridSx}>
          <FormField
            name="vehicle.brand"
            control={control}
            label={t("profile.vehicleBrand")}
          />
          <FormField
            name="vehicle.model"
            control={control}
            label={t("profile.vehicleModel")}
          />
          <FormField
            name="vehicle.color"
            control={control}
            label={t("profile.vehicleColor")}
          />
          <FormField
            name="vehicle.plateNumber"
            control={control}
            label={t("profile.vehiclePlate")}
          />
        </Box>
      )}

      {updateProfileError && (
        <Box sx={{ ...errorAlertSx, mt: 2 }}>{updateProfileError}</Box>
      )}
      {updateProfileSuccess && !isUpdatingProfile && (
        <Box sx={{ ...successAlertSx, mt: 2 }}>{t("profile.saved")}</Box>
      )}

      <Box
        component="button"
        type="submit"
        disabled={isUpdatingProfile}
        sx={{ ...primaryButtonSx, mt: 2.5 }}
      >
        {isUpdatingProfile ? t("profile.saving") : t("profile.saveButton")}
      </Box>
    </Panel>
  );
}
