import type { ReactNode } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import {
  authBrandMarkSx,
  authBrandRowSx,
  authBrandTextSx,
  authCardSx,
  authPageSx,
  authSubtitleSx,
  authTitleSx,
} from "../styles";

interface AuthShellProps {
  title: string;
  subtitle: string;
  children: ReactNode;
  footer: ReactNode;
}

export default function AuthShell({
  title,
  subtitle,
  children,
  footer,
}: AuthShellProps) {
  const { t } = useTranslation();

  return (
    <Box sx={authPageSx}>
      <Box sx={authCardSx}>
        <Box sx={authBrandRowSx}>
          <Typography sx={authBrandTextSx}>{t("app.title")}</Typography>
        </Box>
        <Typography component="h1" sx={authTitleSx}>
          {title}
        </Typography>
        <Typography sx={authSubtitleSx}>{subtitle}</Typography>
        {children}
        {footer}
      </Box>
    </Box>
  );
}
