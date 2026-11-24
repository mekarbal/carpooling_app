import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useNavigate, Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import AuthShell from "../../features/auth/components/AuthShell";
import FormField from "../../shared/ui/FormField";
import { useAuth } from "../../features/auth/useAuth";
import { buildRegisterSchema } from "../../features/auth/schemas";
import {
  authFormSx,
  authSubmitSx,
  authSwitchSx,
} from "../../features/auth/styles";
import {
  accentLinkSx,
  errorAlertSx,
  twoColumnGridSx,
} from "../../shared/styles/common";
interface RegisterValues {
  name: string;
  email: string;
  phone?: string;
  password: string;
}
export default function Register() {
  const { t } = useTranslation();
  const { register: registerUser, isRegistering, registerError } = useAuth();
  const navigate = useNavigate();

  const registerSchema = useMemo(() => buildRegisterSchema(t), [t]);

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(registerSchema),
    defaultValues: { name: "", email: "", phone: "", password: "" },
  });
  const onSubmit = (values: RegisterValues) =>
    registerUser(values).then(() => navigate("/recherche"));

  return (
    <AuthShell
      title={t("auth.registerTitle")}
      subtitle={t("auth.registerSubtitle")}
      footer={
        <Typography sx={authSwitchSx}>
          {t("auth.alreadyAccount")}{" "}
          <Box component={Link} to="/connexion" sx={accentLinkSx}>
            {t("auth.loginLink")}
          </Box>
        </Typography>
      }
    >
      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={authFormSx}>
        <FormField
          name="name"
          control={control}
          label={t("auth.name")}
          placeholder={t("auth.name")}
        />
        <Box sx={twoColumnGridSx}>
          <FormField
            name="email"
            control={control}
            label={t("auth.email")}
            type="email"
            placeholder="email@email.com"
          />
          <FormField
            name="phone"
            control={control}
            label={t("auth.phone")}
            placeholder="06 00 00 00 00"
          />
        </Box>
        <FormField
          name="password"
          control={control}
          label={t("auth.password")}
          type="password"
          placeholder={t("validation.passwordMinLength")}
        />
        {registerError && <Box sx={errorAlertSx}>{registerError}</Box>}
        <Box
          component="button"
          type="submit"
          disabled={isRegistering}
          sx={authSubmitSx}
        >
          {isRegistering ? t("auth.creating") : t("auth.registerButton")}
        </Box>
      </Box>
    </AuthShell>
  );
}
