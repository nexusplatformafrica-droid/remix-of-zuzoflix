import { createServerFn } from "@tanstack/react-start";
import { notFound } from "@tanstack/react-router";
import { z } from "zod";
import { filterLuganda, lugandaFilterOptions } from "./luganda-filters";
import {
  mmx,
  publicMedia,
  MmxError,
  englishCard,
  lugandaCard,
  dedupe,
  type Card,
  type RawCatalog,
  type RawLuganda,
} from "./moviemax.server";

const PER_PAGE = 30;

async function safe<T>(p: Promise<T>, fallback: T): Promise<T> {
  try {
    return await p;
  } catch {
    return fallback;
  }
}

function rethrowMissing(e: unknown): never {
  if (e instanceof MmxError && (e.status === 404 || e.status === 400)) throw notFound();
  throw e;
}

type RawHome = { hero?: RawCatalog[]; trending?: RawCatalog[] };
type RawBrowse = { items?: RawCatalog[] };
type RawLugandaList = { items?: RawLuganda[]; meta?: { last_page?: number } };

export const getHome = createServerFn({ method: "GET" }).handler(async () => {
  const [home, trending, movies, series, luganda] = await Promise.all([
    safe(mmx<RawHome>("/moviebox/home"), {}),
    safe(mmx<RawCatalog[]>("/moviebox/trending"), []),
    safe(mmx<RawBrowse>(`/moviebox/browse?type=movie&sort=Hottest&page=1&per_page=${PER_PAGE}`), {}),
    safe(mmx<RawBrowse>("/moviebox/browse?type=series&sort=Hottest&page=1&per_page=20"), {}),
    safe(mmx<RawLugandaList>("/luganda/narabox?kind=movies&page=1&per_page=15"), {}),
  ]);
  // Featured is the Trending list; fall back to the home answer's trending if the endpoint is down.
  const featuredRaw = trending.length ? trending : (home.trending ?? []);
  return {
    hero: dedupe((home.hero ?? []).map(englishCard)).filter((c) => c.backdrop || c.poster),
    featured: dedupe(featuredRaw.map(englishCard)),
    movies: dedupe((movies.items ?? []).map(englishCard)),
    series: dedupe((series.items ?? []).map(englishCard)),
    luganda: dedupe((luganda.items ?? []).map(lugandaCard)),
  };
});

export const getSidebar = createServerFn({ method: "GET" }).handler(async () => {
  const list = await safe(mmx<RawLugandaList>("/luganda/narabox?kind=movies&page=1&per_page=6"), {});
  return { latest: (list.items ?? []).map(lugandaCard) };
});

const FALLBACK_GENRES = [
  "Action", "Adventure", "Animation", "Biography", "Comedy", "Crime", "Documentary", "Drama", "Family",
  "Fantasy", "History", "Horror", "Music", "Musical", "Mystery", "Romance", "Sci-Fi", "Sport", "Thriller",
  "War", "Western",
];
const SORTS = ["ForYou", "Hottest", "Latest", "Rating"];

type RawFilters = { genres?: string[]; countries?: string[]; sorts?: string[]; years?: string[] };

/** The filter values MovieMax offers for English browsing. */
export const getFilters = createServerFn({ method: "GET" }).handler(async () => {
  const raw = await safe(mmx<RawFilters>("/moviebox/genres"), {});
  return {
    genres: raw.genres?.length ? raw.genres : FALLBACK_GENRES,
    countries: raw.countries ?? [],
    years: raw.years ?? [],
    sorts: raw.sorts?.length ? raw.sorts : SORTS,
  };
});

export const browseEnglish = createServerFn({ method: "GET" })
  .inputValidator((d) =>
    z
      .object({
        type: z.string().max(20),
        genre: z.string().max(40),
        country: z.string().max(40),
        year: z.string().regex(/^([0-9]{4})?$/),
        sort: z.string().max(20),
        page: z.number().int().min(1).max(500),
      })
      .parse(d),
  )
  .handler(async ({ data }): Promise<{ items: Card[]; hasMore: boolean }> => {
    if (data.type === "trending") {
      const list = await mmx<RawCatalog[]>("/moviebox/trending");
      return { items: dedupe(list.map(englishCard)), hasMore: false };
    }
    const params = new URLSearchParams({
      sort: SORTS.includes(data.sort) ? data.sort : "Hottest",
      page: String(data.page),
      per_page: String(PER_PAGE),
    });
    if (["movie", "series", "anime"].includes(data.type)) params.set("type", data.type);
    if (data.genre) params.set("genre", data.genre);
    if (data.country) params.set("country", data.country);
    if (data.year) params.set("year", data.year);
    const res = await mmx<RawBrowse>(`/moviebox/browse?${params.toString()}`);
    const items = dedupe((res.items ?? []).map(englishCard));
    return { items, hasMore: (res.items ?? []).length >= PER_PAGE };
  });

export const listLuganda = createServerFn({ method: "GET" })
  .inputValidator((d) =>
    z.object({
      kind: z.enum(["movies", "tv-shows"]), page: z.number().int().min(1).max(1000),
      vj: z.string().max(100).default(""), genre: z.string().max(100).default(""),
    }).parse(d),
  )
  .handler(async ({ data }) => {
    const catalog = await mmx<{ movies?: RawLuganda[]; series?: RawLuganda[] }>("/luganda/catalog");
    const all = data.kind === "movies" ? (catalog.movies ?? []) : (catalog.series ?? []);
    const filters = lugandaFilterOptions(all);
    const filtered = filterLuganda(all, data.vj, data.genre);
    const lastPage = Math.max(1, Math.ceil(filtered.length / PER_PAGE));
    const page = Math.min(data.page, lastPage);
    return {
      items: filtered.slice((page - 1) * PER_PAGE, page * PER_PAGE).map(lugandaCard),
      lastPage, page, filters,
    };
  });

type RawTitle = RawCatalog & {
  description?: string | null;
  duration?: string | number | null;
  country?: string | null;
  cast?: { name: string; character?: string | null; avatar?: string | null }[];
  seasons?: { season: number; episodes: number }[];
};

export const getEnglishTitle = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ id: z.string().regex(/^[A-Za-z0-9_-]{1,80}$/) }).parse(d))
  .handler(async ({ data }) => {
    let raw: RawTitle;
    try {
      raw = await mmx<RawTitle>(`/moviebox/title/${data.id}`);
    } catch (e) {
      rethrowMissing(e);
    }
    const related = await safe(mmx<RawCatalog[]>(`/moviebox/related/${raw.id}`), []);
    return {
      ...englishCard(raw),
      description: raw.description ?? null,
      country: raw.country ?? null,
      cast: (raw.cast ?? []).slice(0, 12).map((c) => ({
        name: c.name,
        character: c.character ?? null,
        avatar: c.avatar ?? null,
      })),
      seasons: (raw.seasons ?? [])
        .filter((s) => s.season > 0 && s.episodes > 0)
        .map((s) => ({ season: s.season, episodes: s.episodes })),
      related: dedupe(related.map(englishCard)).slice(0, 15),
    };
  });

type RawSource = {
  resolution?: number;
  size?: string | null;
  promo?: boolean;
  playUrl?: string | null;
  downloadUrl?: string | null;
  subtitles?: { label?: string; url?: string; srtDownloadUrl?: string }[];
};

export const getEnglishSources = createServerFn({ method: "GET" })
  .inputValidator((d) =>
    z
      .object({
        id: z.string().regex(/^[0-9]{1,30}$/),
        se: z.number().int().min(0).max(200),
        ep: z.number().int().min(0).max(5000),
      })
      .parse(d),
  )
  .handler(async ({ data }) => {
    const q = data.se > 0 ? `?se=${data.se}&ep=${data.ep}` : "";
    const list = await safe(mmx<RawSource[]>(`/moviebox/sources/${data.id}${q}`), []);
    return list
      .filter((s) => !s.promo && s.playUrl)
      .map((s) => ({
        resolution: s.resolution ?? 0,
        size: s.size ?? null,
        playUrl: publicMedia(s.playUrl) as string,
        downloadUrl: publicMedia(s.downloadUrl),
        subtitles: (s.subtitles ?? [])
          .filter((t) => t.url && t.label)
          .slice(0, 40)
          .map((t) => ({
            label: t.label as string,
            // Relayed through /api/subtitle so the browser may load it as a <track>.
            url: `/api/subtitle?u=${encodeURIComponent(publicMedia(t.url) as string)}`,
            download: publicMedia(t.srtDownloadUrl),
          })),
      }));
  });

type RawLugandaTitle = RawLuganda & {
  seasons?: {
    season: number;
    title?: string | null;
    episodes?: { id: number | string; episode: number; title?: string | null; playUrl?: string | null; downloadUrl?: string | null }[];
  }[];
};

export const getLugandaTitle = createServerFn({ method: "GET" })
  .inputValidator((d) =>
    z.object({ kind: z.enum(["movies", "tv-shows"]), id: z.string().regex(/^[0-9]{1,12}$/) }).parse(d),
  )
  .handler(async ({ data }) => {
    let raw: RawLugandaTitle;
    try {
      raw = await mmx<RawLugandaTitle>(`/luganda/narabox/${data.kind}/${data.id}`);
    } catch (e) {
      rethrowMissing(e);
    }
    return {
      ...lugandaCard(raw),
      description: raw.description ?? null,
      playUrl: publicMedia(raw.playUrl),
      downloadUrl: publicMedia(raw.downloadUrl),
      seasons: (raw.seasons ?? []).map((s) => ({
        season: s.season,
        title: s.title ?? `Season ${s.season}`,
        episodes: (s.episodes ?? [])
          .filter((e) => e.playUrl)
          .map((e) => ({
            episode: e.episode,
            title: e.title ?? `Episode ${e.episode}`,
            playUrl: publicMedia(e.playUrl) as string,
            downloadUrl: publicMedia(e.downloadUrl),
          })),
      })),
    };
  });

type RawSearch = { moviebox?: RawCatalog[]; luganda?: RawLuganda[] };

export const searchAll = createServerFn({ method: "GET" })
  .inputValidator((d) => z.object({ q: z.string().trim().min(1).max(120) }).parse(d))
  .handler(async ({ data }): Promise<{ english: Card[]; luganda: Card[] }> => {
    // Luo and Teso uploads in the answer are deliberately ignored: the site shows English and Luganda only.
    const res = await mmx<RawSearch>(`/search?q=${encodeURIComponent(data.q)}`);
    return {
      english: dedupe((res.moviebox ?? []).map(englishCard)),
      luganda: dedupe((res.luganda ?? []).map(lugandaCard)),
    };
  });
