import { useState } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Rating from "@mui/material/Rating";
import CircularProgress from "@mui/material/CircularProgress";
import PageHeader from "../../shared/ui/PageHeader";
import { InitialsAvatar, Panel, Tabs, Wrap } from "../../shared/ui";
import { useMeQuery } from "../../features/auth/queries";
import ReviewsTable from "../../features/reviews/components/ReviewsTable";
import ProfileDetailsForm from "./components/ProfileDetailsForm";
import { centeredSpinnerSx, pageSx } from "../../shared/styles/common";
import {
  identityEmailSx,
  identityNameSx,
  identityRatingRowSx,
  identityReviewCountSx,
  identityRowSx,
  tabsSpacingSx,
} from "./styles";

const DETAILS_TAB = "details";
const REVIEWS_TAB = "reviews";

export default function Profile() {
  const { t } = useTranslation();
  const { data: me, isLoading } = useMeQuery(true);
  const [tab, setTab] = useState(DETAILS_TAB);

  if (isLoading || !me)
    return (
      <Box sx={centeredSpinnerSx}>
        <CircularProgress />
      </Box>
    );

  return (
    <Wrap sx={{ ...pageSx, maxWidth: 820 }}>
      <PageHeader eyebrow={t("profile.eyebrow")} title={t("profile.title")} />

      <Panel sx={{ mt: 2.75 }}>
        <Box sx={identityRowSx}>
          <InitialsAvatar name={me.name} size={54} />
          <Box>
            <Typography sx={identityNameSx}>{me.name}</Typography>
            <Typography sx={identityEmailSx}>{me.email}</Typography>
            <Box sx={identityRatingRowSx}>
              <Rating
                value={Number(me.averageRating) || 0}
                precision={0.5}
                readOnly
                size="small"
              />
              <Typography sx={identityReviewCountSx}>
                {t("profile.reviewCount", { count: me.reviewCount || 0 })}
              </Typography>
            </Box>
          </Box>
        </Box>
      </Panel>

      <Box sx={tabsSpacingSx}>
        <Tabs
          value={tab}
          onChange={setTab}
          items={[
            { key: DETAILS_TAB, label: t("profile.detailsTitle") },
            {
              key: REVIEWS_TAB,
              label: t("profile.reviewsReceivedTitle"),
              count: me.reviewCount || 0,
            },
          ]}
        />
      </Box>

      {tab === DETAILS_TAB ? (
        <ProfileDetailsForm me={me} />
      ) : (
        <Panel>
          <ReviewsTable userId={me._id} />
        </Panel>
      )}
    </Wrap>
  );
}
