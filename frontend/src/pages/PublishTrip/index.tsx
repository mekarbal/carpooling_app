import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import FormField from "../../shared/ui/FormField";
import PageHeader from "../../shared/ui/PageHeader";
import { Mono, Panel, Wrap } from "../../shared/ui";
import { useCreateTripMutation } from "../../features/trips/queries";
import { buildPublishTripSchema } from "../../features/trips/schemas";
import { formatDateTime } from "../../shared/utils/format";
import {
  arrowSx,
  errorAlertSx,
  pageSx,
  twoColumnGridSx,
} from "../../shared/styles/common";
import {
  formSubmitSx,
  previewCardSx,
  previewDescSx,
  previewLabelSx,
  previewMetaSx,
  previewPriceSx,
  previewPriceUnitSx,
  previewRouteSx,
  publishLayoutSx,
} from "./styles";
interface PublishTripValues {
  departureCity: string;
  arrivalCity: string;
  dateTime: string;
  availableSeats: number;
  price: number;
  description?: string;
}
export default function PublishTrip() {
  const { t, i18n } = useTranslation();
  const navigate = useNavigate();

  const createTrip = useCreateTripMutation();

  const publishTripSchema = useMemo(() => buildPublishTripSchema(t), [t]);

  const { control, handleSubmit, watch } = useForm({
    resolver: yupResolver(publishTripSchema),
    defaultValues: {
      departureCity: "",
      arrivalCity: "",
      dateTime: "",
      availableSeats: 1,
      price: 0,
      description: "",
    },
  });

  const preview = watch();

  const onSubmit = (values: PublishTripValues) =>
    createTrip
      .mutateAsync({
        departure: { city: values.departureCity },
        arrival: { city: values.arrivalCity },
        dateTime: values.dateTime,
        availableSeats: Number(values.availableSeats),
        price: Number(values.price),
        description: values.description,
      })
      .then(() => navigate("/mes-trajets"));

  return (
    <Wrap sx={pageSx}>
      <PageHeader
        eyebrow={t("publishTrip.eyebrow")}
        title={t("publishTrip.title")}
        subtitle={t("publishTrip.subtitle")}
      />

      <Box sx={publishLayoutSx}>
        <Panel component="form" onSubmit={handleSubmit(onSubmit)}>
          <Box sx={twoColumnGridSx}>
            <FormField
              name="departureCity"
              control={control}
              label={t("publishTrip.departureCity")}
              placeholder={t("publishTrip.departurePlaceholder")}
            />
            <FormField
              name="arrivalCity"
              control={control}
              label={t("publishTrip.arrivalCity")}
              placeholder={t("publishTrip.arrivalPlaceholder")}
            />
            <FormField
              name="dateTime"
              control={control}
              label={t("publishTrip.dateTime")}
              type="datetime-local"
            />
            <FormField
              name="availableSeats"
              control={control}
              label={t("publishTrip.availableSeats")}
              type="number"
              min={1}
              step={1}
            />
          </Box>
          <Box sx={{ mt: 2 }}>
            <FormField
              name="price"
              control={control}
              label={t("publishTrip.price")}
              type="number"
              min={0}
              step={5}
            />
          </Box>
          <Box sx={{ mt: 2 }}>
            <FormField
              name="description"
              control={control}
              label={t("publishTrip.description")}
              placeholder={t("publishTrip.descriptionPlaceholder")}
              multiline
              rows={3}
            />
          </Box>
          {createTrip.isError && (
            <Box sx={{ ...errorAlertSx, mt: 2 }}>
              {createTrip.error?.response?.data?.message ||
                t("publishTrip.error")}
            </Box>
          )}
          <Box
            component="button"
            type="submit"
            disabled={createTrip.isPending}
            sx={formSubmitSx}
          >
            {createTrip.isPending
              ? t("publishTrip.publishing")
              : t("publishTrip.publishButton")}
          </Box>
        </Panel>

        <Panel>
          <Typography sx={previewLabelSx}>
            {t("publishTrip.previewTitle")}
          </Typography>
          <Box sx={previewCardSx}>
            <Box sx={previewRouteSx}>
              <span>
                {preview.departureCity || t("publishTrip.departureCity")}
              </span>
              <Box component="span" sx={arrowSx}>
                →
              </Box>
              <span>{preview.arrivalCity || t("publishTrip.arrivalCity")}</span>
            </Box>
            <Box sx={previewMetaSx}>
              <span>
                {preview.dateTime
                  ? formatDateTime(preview.dateTime, i18n.language)
                  : ""}
              </span>
              <span>
                →{" "}
                {t("trip.seats", {
                  count: Number(preview.availableSeats) || 0,
                })}
              </span>
            </Box>
            <Typography sx={previewPriceSx}>
              <Mono>{Number(preview.price) || 0}</Mono>{" "}
              <Box component="span" sx={previewPriceUnitSx}>
                {t("trip.perSeat")}
              </Box>
            </Typography>
            {preview.description && (
              <Typography sx={previewDescSx}>{preview.description}</Typography>
            )}
          </Box>
        </Panel>
      </Box>
    </Wrap>
  );
}
