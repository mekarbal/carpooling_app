import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import { useTranslation } from "react-i18next";
import Box from "@mui/material/Box";
import Typography from "@mui/material/Typography";
import CircularProgress from "@mui/material/CircularProgress";
import FormField from "../../shared/ui/FormField";
import PageHeader from "../../shared/ui/PageHeader";
import TripCard from "../../features/trips/components/TripCard";
import { Mono, Pagination, Wrap } from "../../shared/ui";
import { useTripsQuery } from "../../features/trips/queries";
import { buildSearchSchema } from "../../features/trips/schemas";
import type { TripSearchParams, TripSortKey } from "../../features/trips/types";
import {
  filtersFormSx,
  resultsCountSx,
  resultsHeadSx,
  resultsListSx,
  searchSubmitSx,
  sortSelectSx,
  sortWrapperSx,
} from "./styles";
import { centeredSpinnerSx, mutedTextSx } from "../../shared/styles/common";

const TRIPS_PER_PAGE = 5;

interface SearchValues {
  departure?: string;
  arrival?: string;
  date?: string;
}

export default function Search() {
  const { t } = useTranslation();
  const [params, setParams] = useState<TripSearchParams | null>(null);

  const searchSchema = useMemo(() => buildSearchSchema(), []);

  const { control, handleSubmit } = useForm({
    resolver: yupResolver(searchSchema),
    defaultValues: { departure: "", arrival: "", date: "" },
  });

  const { data, isLoading, isFetching, isFetched } = useTripsQuery(params);

  const onSubmit = (values: SearchValues) => {
    const filters = Object.fromEntries(
      Object.entries(values).filter(([, value]) => value),
    ) as Pick<TripSearchParams, "departure" | "arrival" | "date">;
    setParams({
      ...filters,
      sort: params?.sort ?? "time",
      page: 1,
      limit: TRIPS_PER_PAGE,
    });
  };

  const changeSort = (sort: TripSortKey) =>
    setParams((current) => (current ? { ...current, sort, page: 1 } : current));

  const changePage = (page: number) =>
    setParams((current) => (current ? { ...current, page } : current));

  const hasSearched = params !== null;
  const total = data?.total ?? 0;

  return (
    <Wrap sx={{ pb: "50px" }}>
      <PageHeader eyebrow={t("search.eyebrow")} title={t("search.title")} />

      <Box
        component="form"
        onSubmit={handleSubmit(onSubmit)}
        sx={filtersFormSx}
      >
        <FormField
          name="departure"
          control={control}
          label={t("search.departure")}
          placeholder={t("search.departurePlaceholder")}
        />
        <FormField
          name="arrival"
          control={control}
          label={t("search.arrival")}
          placeholder={t("search.arrivalPlaceholder")}
        />
        <FormField
          name="date"
          control={control}
          label={t("search.date")}
          type="date"
        />
        <Box component="button" type="submit" sx={searchSubmitSx}>
          {t("search.searchButton")}
        </Box>
      </Box>

      {!hasSearched && (
        <Typography sx={{ ...mutedTextSx, mt: 3 }}>
          {t("search.startPrompt")}
        </Typography>
      )}

      {hasSearched && isLoading && (
        <Box sx={centeredSpinnerSx}>
          <CircularProgress />
        </Box>
      )}

      {hasSearched && isFetched && total === 0 && (
        <Typography sx={{ ...mutedTextSx, mt: 3 }}>
          {t("search.noResults")}
        </Typography>
      )}

      {params && data && total > 0 && (
        <Box sx={{ opacity: isFetching ? 0.6 : 1, transition: "opacity .15s" }}>
          <Box sx={resultsHeadSx}>
            <Typography sx={resultsCountSx}>
              <Mono>{total}</Mono> {t("search.resultsCount")}
            </Typography>
            <Box sx={sortWrapperSx}>
              {t("search.sortBy")}
              <Box
                component="select"
                value={params.sort}
                onChange={(event) =>
                  changeSort(event.target.value as TripSortKey)
                }
                sx={sortSelectSx}
              >
                <option value="time">{t("search.sortTime")}</option>
                <option value="price">{t("search.sortPrice")}</option>
                <option value="rating">{t("search.sortRating")}</option>
              </Box>
            </Box>
          </Box>

          <Box sx={resultsListSx}>
            {data.items.map((trip) => (
              <TripCard key={trip._id} trip={trip} />
            ))}
          </Box>

          <Pagination data={data} onChange={changePage} />
        </Box>
      )}
    </Wrap>
  );
}
