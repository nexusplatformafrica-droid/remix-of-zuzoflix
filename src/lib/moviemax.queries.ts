import { queryOptions } from "@tanstack/react-query";
import {
  getHome,
  getSidebar,
  getFilters,
  browseEnglish,
  listLuganda,
  getEnglishTitle,
  getEnglishSources,
  getLugandaTitle,
  searchAll,
} from "./moviemax.functions";

const FIVE_MIN = 5 * 60_000;

export const ENGLISH_GENRES = [
  "Action", "Adventure", "Animation", "Biography", "Comedy", "Crime", "Documentary", "Drama", "Family",
  "Fantasy", "History", "Horror", "Music", "Musical", "Mystery", "Romance", "Sci-Fi", "Sport", "Thriller",
  "War", "Western",
] as const;

export const homeQuery = queryOptions({ queryKey: ["home"], queryFn: () => getHome(), staleTime: FIVE_MIN });

export const sidebarQuery = queryOptions({
  queryKey: ["sidebar"],
  queryFn: () => getSidebar(),
  staleTime: FIVE_MIN,
});

export const filtersQuery = queryOptions({
  queryKey: ["filters"],
  queryFn: () => getFilters(),
  staleTime: 12 * FIVE_MIN,
});

export type EnglishBrowse = { type: string; genre: string; country: string; year: string; sort: string; page: number };

export const englishQuery = (p: EnglishBrowse) =>
  queryOptions({
    queryKey: ["english", p.type, p.genre, p.country, p.year, p.sort, p.page],
    queryFn: () => browseEnglish({ data: p }),
    staleTime: FIVE_MIN,
  });

export const lugandaQuery = (p: { kind: "movies" | "tv-shows"; page: number; vj?: string; genre?: string }) =>
  queryOptions({
    queryKey: ["luganda", p.kind, p.page, p.vj ?? "", p.genre ?? ""],
    queryFn: () => listLuganda({ data: p }),
    staleTime: FIVE_MIN,
  });

export const englishTitleQuery = (id: string) =>
  queryOptions({
    queryKey: ["english-title", id],
    queryFn: () => getEnglishTitle({ data: { id } }),
    staleTime: FIVE_MIN,
  });

export const englishSourcesQuery = (id: string, se: number, ep: number) =>
  queryOptions({
    queryKey: ["english-sources", id, se, ep],
    queryFn: () => getEnglishSources({ data: { id, se, ep } }),
    staleTime: 20_000,
  });

export const lugandaTitleQuery = (kind: "movies" | "tv-shows", id: string) =>
  queryOptions({
    queryKey: ["luganda-title", kind, id],
    queryFn: () => getLugandaTitle({ data: { kind, id } }),
    staleTime: FIVE_MIN,
  });

export const searchQuery = (q: string) =>
  queryOptions({ queryKey: ["search", q], queryFn: () => searchAll({ data: { q } }), staleTime: FIVE_MIN });
