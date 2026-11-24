import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import MuiPagination from "@mui/material/Pagination";
import Typography from "@mui/material/Typography";
import type { Paginated } from "../api/types";
import { paginationBarSx, paginationRangeSx, paginationSx } from "./styles";

interface PaginationProps {
  data: Paginated<unknown>;
  onChange: (page: number) => void;
}

export default function Pagination({ data, onChange }: PaginationProps) {
  const { t } = useTranslation();
  const { page, pages, limit, total, items } = data;
  if (total === 0) return null;
  const from = (page - 1) * limit + 1;
  return (
    <Box sx={paginationBarSx}>
      <Typography sx={paginationRangeSx}>
        {t("pagination.showing", { from, to: from + items.length - 1, total })}
      </Typography>
      {pages > 1 && (
        <MuiPagination
          page={page}
          count={pages}
          onChange={(_event, value) => onChange(value)}
          shape="rounded"
          size="small"
          siblingCount={0}
          boundaryCount={1}
          sx={paginationSx}
        />
      )}
    </Box>
  );
}
