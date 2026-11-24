import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import HeroCarousel from "./components/HeroCarousel";
import { HOME_FEATURES } from "./constants";
import {
  featureCardSx,
  featureDescSx,
  featureIconSx,
  featureTitleSx,
  featuresGridSx,
  featuresSectionSx,
} from "./styles";
import { eyebrowSx } from "../../shared/styles/common";
import { Wrap } from "../../shared/ui";
export default function Home() {
  const { t } = useTranslation();
  return (
    <Box>
      <HeroCarousel />

      <Wrap sx={featuresSectionSx}>
        <Typography sx={eyebrowSx}>{t("home.howItWorks")}</Typography>
        <Box sx={featuresGridSx}>
          {HOME_FEATURES.map(({ icon, titleKey, descKey }) => (
            <Box key={titleKey} sx={featureCardSx}>
              <Box sx={featureIconSx}>{icon}</Box>
              <Typography sx={featureTitleSx}>{t(titleKey)}</Typography>
              <Typography sx={featureDescSx}>{t(descKey)}</Typography>
            </Box>
          ))}
        </Box>
      </Wrap>
    </Box>
  );
}
