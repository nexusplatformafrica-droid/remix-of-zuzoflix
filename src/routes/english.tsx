import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, RouteError, RouteNotFound } from "../components/site/SiteLayout";
import { MovieGrid, Pager } from "../components/site/MovieCard";
import { englishQuery, filtersQuery } from "../lib/moviemax.queries";

type EnglishSearch = { type?: string; genre?: string; country?: string; year?: string; sort?: string; page?: number };
type FilterKey = "type" | "genre" | "country" | "year" | "sort";

const TYPE_LABELS: Record<string, string> = {
  movie: "English Movies",
  series: "English TV Series",
  anime: "Anime",
  trending: "Trending Now",
};

const SORT_LABELS: Record<string, string> = { ForYou: "For you", Hottest: "Hottest", Latest: "Latest", Rating: "Top rated" };

export const Route = createFileRoute("/english")({
  validateSearch: (s: Record<string, unknown>): EnglishSearch => {
    const out: EnglishSearch = {};
    const text = (key: FilterKey) => {
      const v = s[key];
      if (typeof v === "string" && v) out[key] = v.slice(0, 40);
      else if (typeof v === "number") out[key] = String(v);
    };
    text("type");
    text("genre");
    text("country");
    text("year");
    text("sort");
    if (out.year && !/^[0-9]{4}$/.test(out.year)) delete out.year;
    const p = Number(s["page"]);
    if (Number.isInteger(p) && p > 1) out.page = p;
    return out;
  },
  loaderDeps: ({ search }) => ({
    type: search.type ?? "",
    genre: search.genre ?? "",
    country: search.country ?? "",
    year: search.year ?? "",
    sort: search.sort ?? "",
    page: search.page ?? 1,
  }),
  loader: async ({ context, deps }) => {
    const [list, filters] = await Promise.all([
      context.queryClient.ensureQueryData(englishQuery({ ...deps, page: Math.min(deps.page, 500) })),
      context.queryClient.ensureQueryData(filtersQuery),
    ]);
    return { list, filters };
  },
  head: () => ({
    meta: [
      { title: "English Movies & TV Series — ZuzoFlix" },
      { name: "description", content: "Browse English movies, TV series and anime by type, genre, country and year on ZuzoFlix." },
      { property: "og:title", content: "English Movies & TV Series — ZuzoFlix" },
      { property: "og:description", content: "Browse English movies, TV series and anime by type, genre, country and year on ZuzoFlix." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: EnglishPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function EnglishPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const type = search.type ?? "";
  const genre = search.genre ?? "";
  const page = Math.min(search.page ?? 1, 500);
  const { list, filters } = Route.useLoaderData();
  const base = TYPE_LABELS[type] ?? "English Movies & Series";
  const title = [genre, search.country, search.year].filter(Boolean).concat(base).join(" — ");
  const trending = type === "trending";

  const setFilter = (key: FilterKey, value: string) => {
    void navigate({
      to: ".",
      search: (prev) => {
        const next: EnglishSearch = { ...prev };
        delete next.page;
        if (value) next[key] = value;
        else delete next[key];
        return next;
      },
    });
  };

  const select = (key: FilterKey, label: string, all: string, options: { value: string; text: string }[], disabled = false) => (
    <label className="mmx-filter">
      <span>{label}</span>
      <select value={search[key] ?? ""} disabled={disabled} onChange={(e) => setFilter(key, e.target.value)}>
        <option value="">{all}</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.text}
          </option>
        ))}
      </select>
    </label>
  );
  const plain = (values: string[]) => values.map((v) => ({ value: v, text: v }));

  return (
    <SiteLayout>
      <header>
        <h1>{title}</h1>
      </header>
      <div className="mmx-filters">
        {select("type", "Type", "All types", [
          { value: "movie", text: "Movies" },
          { value: "series", text: "TV Series" },
          { value: "anime", text: "Anime" },
          { value: "trending", text: "Trending" },
        ])}
        {select("genre", "Genre", "All genres", plain(filters.genres), trending)}
        {select("country", "Country", "All countries", plain(filters.countries), trending)}
        {select("year", "Year", "All years", plain(filters.years), trending)}
        {select(
          "sort",
          "Sort by",
          "Hottest",
          filters.sorts.filter((v) => v !== "Hottest").map((v) => ({ value: v, text: SORT_LABELS[v] ?? v })),
          trending,
        )}
        {(search.type || search.genre || search.country || search.year || search.sort) && (
          <Link to="/english" className="mmx-btn mmx-filter-clear">
            Clear filters
          </Link>
        )}
      </div>
      <MovieGrid cards={list.items} />
      <Pager
        page={page}
        lastPage={null}
        hasMore={list.hasMore}
        link={(p, children, className) => (
          <Link
            key={`${p}-${className ?? "n"}`}
            from={Route.fullPath}
            to="."
            search={(prev) => ({ ...prev, page: p })}
            {...(className ? { className } : {})}
          >
            {children}
          </Link>
        )}
      />
    </SiteLayout>
  );
}
