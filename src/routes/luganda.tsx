import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { SiteLayout, RouteError, RouteNotFound } from "../components/site/SiteLayout";
import { MovieGrid, Pager } from "../components/site/MovieCard";
import { lugandaQuery } from "../lib/moviemax.queries";

type LugandaSearch = { kind?: "movies" | "tv-shows"; page?: number };

export const Route = createFileRoute("/luganda")({
  validateSearch: (s: Record<string, unknown>): LugandaSearch => {
    const out: LugandaSearch = {};
    if (s["kind"] === "tv-shows") out.kind = "tv-shows";
    if (s["kind"] === "movies") out.kind = "movies";
    const p = Number(s["page"]);
    if (Number.isInteger(p) && p > 1) out.page = p;
    return out;
  },
  loaderDeps: ({ search }) => ({ kind: search.kind ?? ("movies" as const), page: search.page ?? 1 }),
  loader: ({ context, deps }) =>
    context.queryClient.ensureQueryData(lugandaQuery({ kind: deps.kind, page: Math.min(deps.page, 1000) })),
  head: () => ({
    meta: [
      { title: "Luganda Translated Movies & Series (VJ) — Fojik" },
      { name: "description", content: "Watch Luganda translated movies and TV series from your favourite VJs on Fojik." },
      { property: "og:title", content: "Luganda Translated Movies & Series (VJ) — Fojik" },
      { property: "og:description", content: "Watch Luganda translated movies and TV series from your favourite VJs on Fojik." },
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
  const kind = search.kind ?? "movies";
  const page = Math.min(search.page ?? 1, 1000);
  const { data } = useSuspenseQuery(lugandaQuery({ kind, page }));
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
