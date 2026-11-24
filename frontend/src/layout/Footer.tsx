import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import { footerInnerSx, footerSx } from "./styles";
import { Wrap } from "../shared/ui";
export default function Footer() {
  const { t } = useTranslation();
  return (
    <Box component="footer" sx={footerSx}>
      <Wrap sx={footerInnerSx}>
        <span>{t("footer.tagline")}</span>
        <span>{t("footer.project")}</span>
      </Wrap>
    </Box>
  );
}
