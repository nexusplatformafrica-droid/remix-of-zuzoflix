import { useRef, useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { SiteLayout, RouteError, RouteNotFound } from "../components/site/SiteLayout";
import { CardCarousel, MovieGrid, TitleLink } from "../components/site/MovieCard";
import { homeQuery } from "../lib/moviemax.queries";
import type { Card } from "../lib/moviemax.server";

const DESCRIPTION = "Watch and download English movies, TV series and Luganda translated (VJ) films on ZuzoFlix.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ZuzoFlix — English & Luganda Movies and TV Series" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "ZuzoFlix — English & Luganda Movies and TV Series" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  staticData: { importedDocument: { html: { lang: "en-US" } } },
  loader: ({ context }) => context.queryClient.ensureQueryData(homeQuery),
  component: Index,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function HeroSlider({ cards }: { cards: Card[] }) {
  const track = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const pages = Math.ceil(cards.length / 2);
  const go = (i: number) => {
    const el = track.current;
    if (el) el.scrollTo({ left: i * el.clientWidth, behavior: "smooth" });
  };
  return (
    <div className="slider float-left relative w-full" style={{ display: "block" }} id="slider-movies-tvshows">
      <div
        className="mmx-track"
        ref={track}
        onScroll={(e) => {
          const el = e.currentTarget;
          setActive(Math.round(el.scrollLeft / Math.max(1, el.clientWidth)));
        }}
      >
        {cards.map((c, i) => (
          <div className="mmx-slide" key={c.id}>
            <article className="item float-left">
              <div className="image overflow-hidden relative">
                <TitleLink card={c}>
                  <img
                    src={c.backdrop ?? c.poster ?? ""}
                    alt={c.title}
                    loading={i < 2 ? "eager" : "lazy"}
                    fetchPriority={i === 0 ? "high" : "auto"}
                  />
                </TitleLink>
                <TitleLink card={c}>
                  <div className="data bottom-0 float-left left-0 absolute">
                    <h3 className="title overflow-hidden text-ellipsis whitespace-nowrap [text-shadow:rgb(0,0,0)_0px_0px_10px]">
                      {c.title}
                    </h3>
                    <span>{c.year}</span>
                  </div>
                </TitleLink>
                <span className="item_type bottom-0 absolute right-0">{c.kind === "series" ? "TV" : "Movie"}</span>
              </div>
            </article>
          </div>
        ))}
      </div>
      <div className="owl-controls clickable text-center select-none">
        <div>
          {Array.from({ length: pages }, (_, i) => (
            <div
              className={`owl-page inline-block${i === Math.min(active, pages - 1) ? " active" : ""}`}
              key={i}
              role="button"
              aria-label={`Show slide ${i + 1}`}
              onClick={() => go(i)}
            >
              <span />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function Index() {
  // Loader data (not a second query read) feeds the page: the query cache is not sent to the browser, so reading it during hydration would refetch and mismatch.
  const data = Route.useLoaderData();
  const empty =
    data.featured.length + data.movies.length + data.series.length + data.luganda.length + data.hero.length === 0;
  return (
    <SiteLayout>
      {empty && <div className="mmx-note">Movies could not be loaded right now. Please refresh in a moment.</div>}
      {data.hero.length > 0 && <HeroSlider cards={data.hero} />}
      {data.featured.length > 0 && <CardCarousel title="Featured" cards={data.featured} />}
      {data.movies.length > 0 && (
        <>
          <header>
            <h2>English Movies</h2>
            <span>
              <Link className="see-all" to="/english" search={{ type: "movie" }}>
                See all
              </Link>
            </span>
          </header>
          <MovieGrid cards={data.movies} />
        </>
      )}
      {data.luganda.length > 0 && (
        <>
          <header>
            <h2>Luganda Translated</h2>
            <span>
              <Link className="see-all" to="/luganda">
                See all
              </Link>
            </span>
          </header>
          <MovieGrid cards={data.luganda} />
        </>
      )}
      {data.series.length > 0 && (
        <>
          <header>
            <h2>TV &amp; WEB Series</h2>
            <span>
              <Link className="see-all" to="/english" search={{ type: "series" }}>
                See all
              </Link>
            </span>
          </header>
          <MovieGrid cards={data.series} />
        </>
      )}
    </SiteLayout>
  );
}
