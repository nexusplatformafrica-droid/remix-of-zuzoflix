import { createFileRoute } from "@tanstack/react-router";
import { SiteLayout, RouteError, RouteNotFound } from "../components/site/SiteLayout";
import { MovieGrid } from "../components/site/MovieCard";
import { searchQuery } from "../lib/moviemax.queries";

type SearchParams = { q?: string };

export const Route = createFileRoute("/search")({
  validateSearch: (s: Record<string, unknown>): SearchParams => {
    const q = s["q"];
    const text = typeof q === "string" || typeof q === "number" ? String(q).trim().slice(0, 120) : "";
    return text ? { q: text } : {};
  },
  loaderDeps: ({ search }) => ({ q: search.q ?? "" }),
  loader: ({ context, deps }) => (deps.q ? context.queryClient.ensureQueryData(searchQuery(deps.q)) : null),
  head: () => ({
    meta: [
      { title: "Search — ZuzoFlix" },
      { name: "description", content: "Search English and Luganda movies and TV series on ZuzoFlix." },
      { property: "og:title", content: "Search — ZuzoFlix" },
      { property: "og:description", content: "Search English and Luganda movies and TV series on ZuzoFlix." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
      { name: "robots", content: "noindex" },
    ],
  }),
  component: SearchPage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function Results({ q }: { q: string }) {
  const data = Route.useLoaderData();
  if (!data) return null;
  if (data.english.length + data.luganda.length === 0) {
    return <div className="mmx-note">No results for “{q}”.</div>;
  }
  return (
    <>
      {data.english.length > 0 && (
        <>
          <header>
            <h2>English</h2>
          </header>
          <MovieGrid cards={data.english} />
        </>
      )}
      {data.luganda.length > 0 && (
        <>
          <header>
            <h2>Luganda</h2>
          </header>
          <MovieGrid cards={data.luganda} />
        </>
      )}
    </>
  );
}

function SearchPage() {
  const { q } = Route.useSearch();
  return (
    <SiteLayout>
      <header>
        <h1>{q ? `Results for “${q}”` : "Search"}</h1>
      </header>
      {q ? <Results q={q} /> : <div className="mmx-note">Type a movie or series name in the search box.</div>}
    </SiteLayout>
  );
}
