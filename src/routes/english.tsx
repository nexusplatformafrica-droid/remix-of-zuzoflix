import { createFileRoute, Link } from "@tanstack/react-router";
import { useSuspenseQuery } from "@tanstack/react-query";
import { SiteLayout, RouteError, RouteNotFound } from "../components/site/SiteLayout";
import { MovieGrid, Pager } from "../components/site/MovieCard";
import { englishQuery } from "../lib/moviemax.queries";

type EnglishSearch = { type?: string; genre?: string; page?: number };

const TYPE_LABELS: Record<string, string> = {
  movie: "English Movies",
  series: "English TV Series",
  anime: "Anime",
  trending: "Trending Now",
};

export const Route = createFileRoute("/english")({
  validateSearch: (s: Record<string, unknown>): EnglishSearch => {
    const out: EnglishSearch = {};
    const t = s["type"];
    if (typeof t === "string" && t) out.type = t;
    const g = s["genre"];
    if (typeof g === "string" && g) out.genre = g;
    const p = Number(s["page"]);
    if (Number.isInteger(p) && p > 1) out.page = p;
    return out;
  },
  loaderDeps: ({ search }) => ({ type: search.type ?? "", genre: search.genre ?? "", page: search.page ?? 1 }),
  loader: ({ context, deps }) =>
    context.queryClient.ensureQueryData(englishQuery({ ...deps, page: Math.min(deps.page, 500) })),
  head: () => ({
    meta: [
      { title: "English Movies & TV Series — Fojik" },
      { name: "description", content: "Browse English movies, TV series and anime by type and genre on Fojik." },
      { property: "og:title", content: "English Movies & TV Series — Fojik" },
      { property: "og:description", content: "Browse English movies, TV series and anime by type and genre on Fojik." },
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
  const type = search.type ?? "";
  const genre = search.genre ?? "";
  const page = Math.min(search.page ?? 1, 500);
  const { data } = useSuspenseQuery(englishQuery({ type, genre, page }));
  const base = TYPE_LABELS[type] ?? "English Movies & Series";
  const title = genre ? `${genre} — ${base}` : base;
  return (
    <SiteLayout>
      <header>
        <h1>{title}</h1>
      </header>
      <MovieGrid cards={data.items} />
      <Pager
        page={page}
        lastPage={null}
        hasMore={data.hasMore}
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
