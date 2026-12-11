import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, RouteError, RouteNotFound } from "../components/site/SiteLayout";
import { MovieGrid, Pager } from "../components/site/MovieCard";
import { lugandaQuery } from "../lib/moviemax.queries";

type LugandaSearch = { kind?: "movies" | "tv-shows"; page?: number; vj?: string; genre?: string };

export const Route = createFileRoute("/luganda")({
  validateSearch: (s: Record<string, unknown>): LugandaSearch => {
    const out: LugandaSearch = {};
    if (s["kind"] === "tv-shows") out.kind = "tv-shows";
    if (s["kind"] === "movies") out.kind = "movies";
    for (const key of ["vj", "genre"] as const) {
      const value = s[key];
      if (typeof value === "string" && value.trim()) out[key] = value.trim().slice(0, 100);
    }
    const p = Number(s["page"]);
    if (Number.isInteger(p) && p > 1) out.page = p;
    return out;
  },
  loaderDeps: ({ search }) => ({
    kind: search.kind ?? ("movies" as const), page: search.page ?? 1,
    vj: search.vj ?? "", genre: search.genre ?? "",
  }),
  loader: ({ context, deps }) =>
    context.queryClient.ensureQueryData(lugandaQuery({ ...deps, page: Math.min(deps.page, 1000) })),
  head: () => ({
    meta: [
      { title: "Luganda Translated Movies & Series (VJ) — ZuzoFlix" },
      { name: "description", content: "Watch Luganda translated movies and TV series from your favourite VJs on ZuzoFlix." },
      { property: "og:title", content: "Luganda Translated Movies & Series (VJ) — ZuzoFlix" },
      { property: "og:description", content: "Watch Luganda translated movies and TV series from your favourite VJs on ZuzoFlix." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: LugandaPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function LugandaPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const kind = search.kind ?? "movies";
  const data = Route.useLoaderData();
  const page = data.page;
  const setFilter = (key: "vj" | "genre", value: string) => {
    void navigate({ to: ".", search: (prev) => {
      const next = { ...prev };
      delete next.page;
      if (value) next[key] = value;
      else delete next[key];
      return next;
    } });
  };
  return (
    <SiteLayout>
      <header>
        <h1>{kind === "movies" ? "Luganda Movies" : "Luganda TV Series"}</h1>
      </header>
      <div className="mmx-btns" style={{ padding: "0 10px" }}>
        <Link to="/luganda" search={{ kind: "movies" }} className={`mmx-btn${kind === "movies" ? " on" : ""}`}>
          Movies
        </Link>
        <Link to="/luganda" search={{ kind: "tv-shows" }} className={`mmx-btn${kind === "tv-shows" ? " on" : ""}`}>
          TV Series
        </Link>
      </div>
      <div className="mmx-filters">
        <label className="mmx-filter">
          <span>VJ</span>
          <select value={search.vj ?? ""} onChange={(e) => setFilter("vj", e.target.value)}>
            <option value="">All VJs</option>
            {data.filters.vjs.map((vj) => <option key={vj} value={vj}>{vj}</option>)}
          </select>
        </label>
        <label className="mmx-filter">
          <span>Genre</span>
          <select value={search.genre ?? ""} onChange={(e) => setFilter("genre", e.target.value)}>
            <option value="">All genres</option>
            {data.filters.genres.map((genre) => <option key={genre} value={genre}>{genre}</option>)}
          </select>
        </label>
        {(search.vj || search.genre) && (
          <Link to="/luganda" search={{ kind }} className="mmx-btn mmx-filter-clear">Clear filters</Link>
        )}
      </div>
      <MovieGrid cards={data.items} />
      <Pager
        page={page}
        lastPage={data.lastPage}
        hasMore={page < data.lastPage}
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
