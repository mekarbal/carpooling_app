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
import { buildLoginSchema } from "../../features/auth/schemas";
import {
  authFormSx,
  authSubmitSx,
  authSwitchSx,
} from "../../features/auth/styles";
import { accentLinkSx, errorAlertSx } from "../../shared/styles/common";
export default function Login() {
  const { t } = useTranslation();
  const { login, isLoggingIn, loginError } = useAuth();
  const navigate = useNavigate();

  const loginSchema = useMemo(() => buildLoginSchema(t), [t]);

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  });

  const onSubmit = (values: { email: string; password: string }) =>
    login(values).then(() => navigate("/recherche"));

  return (
    <AuthShell
      title={t("auth.loginTitle")}
      subtitle={t("auth.loginSubtitle")}
      footer={
        <Typography sx={authSwitchSx}>
          {t("auth.noAccount")}{" "}
          <Box component={Link} to="/inscription" sx={accentLinkSx}>
            {t("auth.signUpLink")}
          </Box>
        </Typography>
      }
    >
      <Box component="form" onSubmit={handleSubmit(onSubmit)} sx={authFormSx}>
        <FormField
          name="email"
          control={control}
          label={t("auth.email")}
          type="email"
          placeholder="vous@exemple.com"
        />
        <FormField
          name="password"
          control={control}
          label={t("auth.password")}
          type="password"
          placeholder="***************"
        />
        {loginError && <Box sx={errorAlertSx}>{loginError}</Box>}
        <Box
          component="button"
          type="submit"
          disabled={isLoggingIn}
          sx={authSubmitSx}
        >
          {isLoggingIn ? t("auth.loggingIn") : t("auth.loginButton")}
        </Box>
      </Box>
    </AuthShell>
  );
}
