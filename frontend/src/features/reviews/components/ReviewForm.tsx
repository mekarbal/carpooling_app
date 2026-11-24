import { useState } from "react";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import Rating from "@mui/material/Rating";
import { useMyReviewQuery, useCreateReviewMutation } from "../queries";
import {
  errorAlertSx,
  miniButtonSx,
  mutedTextSx,
  textareaSx,
} from "../../../shared/styles/common";

interface ReviewFormProps {
  tripId: string;
  targetId: string;
  targetName?: string;
}

export default function ReviewForm({
  tripId,
  targetId,
  targetName,
}: ReviewFormProps) {
  const { t } = useTranslation();
  const [rating, setRating] = useState<number | null>(0);
  const [comment, setComment] = useState("");

  const { data: existingReview, isLoading } = useMyReviewQuery(
    tripId,
    targetId,
  );
  const createReview = useCreateReviewMutation();

  if (isLoading) return null;

  if (existingReview) {
    return (
      <Box>
        <Typography sx={{ ...mutedTextSx, fontSize: ".88rem" }}>
          {t("review.alreadyLeft", { name: targetName })}
        </Typography>
        <Rating value={existingReview.rating} readOnly size="small" />
      </Box>
    );
  }
  return (
    <Box>
      <Typography sx={{ fontSize: ".92rem", fontWeight: 600 }}>
        {t("review.rateTitle", { name: targetName })}
      </Typography>
      <Rating
        value={rating}
        onChange={(_event, value) => setRating(value)}
        sx={{ mt: 0.5 }}
      />
      <Box
        component="textarea"
        rows={2}
        placeholder={t("review.commentPlaceholder")}
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        sx={{ ...textareaSx, mt: 1 }}
      />
      <Box
        component="button"
        type="button"
        disabled={!rating || createReview.isPending}
        onClick={() =>
          rating && createReview.mutate({ tripId, targetId, rating, comment })
        }
        sx={{ ...miniButtonSx, mt: 1.25 }}
      >
        {createReview.isPending
          ? t("review.sending")
          : t("review.submitButton")}
      </Box>
      {createReview.isError && (
        <Box sx={{ ...errorAlertSx, mt: 1.25 }}>
          {createReview.error?.response?.data?.message || t("review.error")}
        </Box>
      )}
    </Box>
  );
}
