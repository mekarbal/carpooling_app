import * as yup from "yup";
import type { TFunction } from "i18next";

export const buildLoginSchema = (t: TFunction) =>
  yup.object({
    email: yup
      .string()
      .email(t("validation.invalidEmail"))
      .required(t("validation.emailRequired")),
    password: yup.string().required(t("validation.passwordRequired")),
  });

export const buildRegisterSchema = (t: TFunction) =>
  yup.object({
    name: yup.string().required(t("validation.nameRequired")),
    email: yup
      .string()
      .email(t("validation.invalidEmail"))
      .required(t("validation.emailRequired")),
    phone: yup.string().optional(),
    password: yup
      .string()
      .min(6, t("validation.passwordMinLength"))
      .required(t("validation.passwordRequired")),
  });

export const buildProfileSchema = (t: TFunction) =>
  yup.object({
    name: yup.string().required(t("validation.nameRequired")),
    phone: yup.string().optional(),
    vehicle: yup.object({
      brand: yup.string().optional(),
      model: yup.string().optional(),
      color: yup.string().optional(),
      plateNumber: yup.string().optional(),
    }),
  });
