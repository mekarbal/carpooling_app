import { useState } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import { useUserReviewsQuery } from "../queries";
import { starString } from "../../../shared/utils/format";
import { mutedTextSx } from "../../../shared/styles/common";
import { Pagination } from "../../../shared/ui";
import {
  reviewCommentSx,
  reviewHeadSx,
  reviewRowSx,
  reviewStarsSx,
} from "../styles";
import { tokens } from "../../../shared/styles/tokens";

const REVIEWS_PER_PAGE = 3;

export default function DriverReviews({ driverId }: { driverId: string }) {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useUserReviewsQuery(
    driverId,
    page,
    REVIEWS_PER_PAGE,
  );

  if (isLoading) return <CircularProgress size={20} />;

  const reviews = data?.items ?? [];
  const total = data?.total ?? 0;

  if (total === 0)
    return (
      <Typography sx={{ ...mutedTextSx, fontSize: ".88rem" }}>
        {t("profile.noReviews")}
      </Typography>
    );

  return (
    <Box>
      {reviews.map((review, index) => (
        <Box
          key={review._id}
          sx={{
            ...reviewRowSx,
            borderTop: index === 0 ? "none" : `1px solid ${tokens.border}`,
          }}
        >
          <Box sx={reviewHeadSx}>
            <Box component="b">{review.author?.name}</Box>
            <Box component="span" sx={reviewStarsSx}>
              {starString(review.rating)}
            </Box>
          </Box>
          {review.comment && (
            <Typography sx={reviewCommentSx}>{review.comment}</Typography>
          )}
        </Box>
      ))}

      {data && <Pagination data={data} onChange={setPage} />}
    </Box>
  );
}
