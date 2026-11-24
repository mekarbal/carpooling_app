import * as yup from "yup";
import type { TFunction } from "i18next";

export const buildSearchSchema = () =>
  yup.object({
    departure: yup.string().optional(),
    arrival: yup.string().optional(),
    date: yup.string().optional(),
  });

export const buildPublishTripSchema = (t: TFunction) =>
  yup.object({
    departureCity: yup.string().required(t("validation.departureCityRequired")),
    arrivalCity: yup.string().required(t("validation.arrivalCityRequired")),
    dateTime: yup.string().required(t("validation.dateTimeRequired")),
    availableSeats: yup
      .number()
      .typeError(t("validation.numberRequired"))
      .min(1, t("validation.minOneSeat"))
      .required(),
    price: yup
      .number()
      .typeError(t("validation.numberRequired"))
      .min(0, t("validation.negativePrice"))
      .required(),
    description: yup.string().optional(),
  });
