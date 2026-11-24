import { useState } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Rating from "@mui/material/Rating";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import { useUserReviewsQuery } from "../queries";
import { formatDate } from "../../../shared/utils/format";
import { InitialsAvatar, Pagination } from "../../../shared/ui";
import { arrowSx, mutedTextSx } from "../../../shared/styles/common";
import {
  authorCellSx,
  commentCellSx,
  dateCellSx,
  tableCellSx,
  tableHeadCellSx,
  tableRowSx,
  tableScrollSx,
  tableSx,
  tripCellSx,
} from "../styles";

const REVIEWS_PER_PAGE = 5;

export default function ReviewsTable({ userId }: { userId: string }) {
  const { t, i18n } = useTranslation();
  const [page, setPage] = useState(1);

  const { data, isLoading } = useUserReviewsQuery(
    userId,
    page,
    REVIEWS_PER_PAGE,
  );

  if (isLoading) return <CircularProgress size={20} />;

  const total = data?.total ?? 0;
  const pageItems = data?.items ?? [];

  if (total === 0)
    return (
      <Typography sx={{ ...mutedTextSx, fontSize: ".88rem" }}>
        {t("profile.noReviews")}
      </Typography>
    );

  return (
    <Box>
      <Box sx={tableScrollSx}>
        <Box component="table" sx={tableSx}>
          <Box component="thead">
            <Box component="tr">
              <Box component="th" sx={tableHeadCellSx}>
                {t("profile.tableAuthor")}
              </Box>
              <Box component="th" sx={tableHeadCellSx}>
                {t("profile.tableTrip")}
              </Box>
              <Box component="th" sx={tableHeadCellSx}>
                {t("profile.tableDate")}
              </Box>
              <Box component="th" sx={tableHeadCellSx}>
                {t("profile.tableRating")}
              </Box>
              <Box component="th" sx={tableHeadCellSx}>
                {t("profile.tableComment")}
              </Box>
            </Box>
          </Box>
          <Box component="tbody">
            {pageItems.map((review) => (
              <Box component="tr" key={review._id} sx={tableRowSx}>
                <Box component="td" sx={tableCellSx}>
                  <Box sx={authorCellSx}>
                    <InitialsAvatar name={review.author?.name} size={30} />
                    {review.author?.name}
                  </Box>
                </Box>
                <Box component="td" sx={tableCellSx}>
                  {review.trip ? (
                    <Box sx={tripCellSx}>
                      <span>{review.trip.departure.city}</span>
                      <Box component="span" sx={arrowSx}>
                        →
                      </Box>
                      <span>{review.trip.arrival.city}</span>
                    </Box>
                  ) : (
                    <Box component="span" sx={mutedTextSx}>
                      —
                    </Box>
                  )}
                </Box>
                <Box component="td" sx={{ ...tableCellSx, ...dateCellSx }}>
                  {review.trip
                    ? formatDate(review.trip.dateTime, i18n.language)
                    : "—"}
                </Box>
                <Box component="td" sx={tableCellSx}>
                  <Rating value={review.rating} readOnly size="small" />
                </Box>
                <Box component="td" sx={{ ...tableCellSx, ...commentCellSx }}>
                  {review.comment || "—"}
                </Box>
              </Box>
            ))}
          </Box>
        </Box>
      </Box>

      {data && <Pagination data={data} onChange={setPage} />}
    </Box>
  );
}
