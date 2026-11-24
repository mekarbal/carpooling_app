import { Link } from "react-router-dom";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import { useCarousel } from "../../../shared/hooks/useCarousel";
import { usePrefersReducedMotion } from "../../../shared/hooks/usePrefersReducedMotion";
import { Wrap } from "../../../shared/ui";
import { HOME_SLIDES, SLIDE_INTERVAL_MS } from "../constants";
import {
  carouselArrowSx,
  carouselArrowsSx,
  carouselControlsSx,
  carouselDotSx,
  carouselDotsSx,
  carouselGlowSx,
  carouselSectionSx,
  carouselTrackSx,
  carouselViewportSx,
  slideChipSx,
  slideChipsSx,
  slideCounterSx,
  slideCtasSx,
  slideEyebrowSx,
  slideGhostCtaSx,
  slidePrimaryCtaSx,
  slideSubtitleSx,
  slideSx,
  slideTitleSx,
} from "../styles";

export default function HeroCarousel() {
  const { t } = useTranslation();
  const prefersReducedMotion = usePrefersReducedMotion();

  const { index, goTo, goNext, goPrev, pause, resume, swipeHandlers } =
    useCarousel({
      count: HOME_SLIDES.length,
      intervalMs: SLIDE_INTERVAL_MS,
      autoPlay: !prefersReducedMotion,
    });

  const activeSlide = HOME_SLIDES[index];

  return (
    <Box
      component="section"
      sx={carouselSectionSx}
      onMouseEnter={pause}
      onMouseLeave={resume}
      onFocusCapture={pause}
      onBlurCapture={resume}
      aria-roledescription="carousel"
      aria-label={t("home.carouselLabel")}
    >
      <Box sx={carouselGlowSx(activeSlide.tint)} aria-hidden />
      <Wrap>
        <Box sx={carouselViewportSx} {...swipeHandlers}>
          <Box sx={carouselTrackSx(index, !prefersReducedMotion)}>
            {HOME_SLIDES.map((slide, slideIndex) => {
              const isActive = slideIndex === index;
              return (
                <Box
                  key={slide.id}
                  sx={slideSx}
                  role="group"
                  aria-roledescription="slide"
                  aria-hidden={!isActive}
                  aria-label={`${slideIndex + 1} / ${HOME_SLIDES.length}`}
                >
                  <Typography sx={slideEyebrowSx(slide.tint)}>
                    {t(slide.eyebrowKey)}
                  </Typography>
                  <Typography component="h1" sx={slideTitleSx}>
                    {t(slide.titleKey)}
                  </Typography>
                  <Typography sx={slideSubtitleSx}>
                    {t(slide.subtitleKey)}
                  </Typography>
                  <Box sx={slideChipsSx}>
                    {slide.chipKeys.map((chipKey) => (
                      <Box key={chipKey} sx={slideChipSx(slide.tint)}>
                        {t(chipKey)}
                      </Box>
                    ))}
                  </Box>
                  <Box sx={slideCtasSx}>
                    <Box
                      component={Link}
                      to={slide.primaryCta.to}
                      tabIndex={isActive ? 0 : -1}
                      sx={slidePrimaryCtaSx(slide.tint)}
                    >
                      {t(slide.primaryCta.labelKey)} →
                    </Box>
                    <Box
                      component={Link}
                      to={slide.secondaryCta.to}
                      tabIndex={isActive ? 0 : -1}
                      sx={slideGhostCtaSx}
                    >
                      {t(slide.secondaryCta.labelKey)}
                    </Box>
                  </Box>
                </Box>
              );
            })}
          </Box>
        </Box>

        <Box sx={carouselControlsSx}>
          <Box sx={carouselDotsSx}>
            {HOME_SLIDES.map((slide, slideIndex) => (
              <Box
                key={slide.id}
                component="button"
                type="button"
                onClick={() => goTo(slideIndex)}
                aria-label={t("home.goToSlide", { number: slideIndex + 1 })}
                aria-current={slideIndex === index}
                sx={carouselDotSx(slideIndex === index, activeSlide.tint)}
              />
            ))}
            <Typography component="span" sx={{ ...slideCounterSx, ml: 1.5 }}>
              {index + 1} / {HOME_SLIDES.length}
            </Typography>
          </Box>

          <Box sx={carouselArrowsSx}>
            <Box
              component="button"
              type="button"
              onClick={goPrev}
              aria-label={t("home.previousSlide")}
              sx={carouselArrowSx}
            >
              ‹
            </Box>
            <Box
              component="button"
              type="button"
              onClick={goNext}
              aria-label={t("home.nextSlide")}
              sx={carouselArrowSx}
            >
              ›
            </Box>
          </Box>
        </Box>
      </Wrap>
    </Box>
  );
}
