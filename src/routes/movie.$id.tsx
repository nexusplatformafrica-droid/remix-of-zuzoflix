import { useState } from "react";
import { createFileRoute, Link } from "@tanstack/react-router";
import { useQuery } from "@tanstack/react-query";
import { Download, Play, Star } from "lucide-react";
import { SiteLayout, RouteError, RouteNotFound } from "../components/site/SiteLayout";
import { MovieGrid } from "../components/site/MovieCard";
import { Player } from "../components/site/Player";
import { englishSourcesQuery, englishTitleQuery } from "../lib/moviemax.queries";

export const Route = createFileRoute("/movie/$id")({
  loader: ({ context, params }) => context.queryClient.ensureQueryData(englishTitleQuery(params.id)),
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Title — ZuzoFlix" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.title}${loaderData.year ? ` (${loaderData.year})` : ""} — Watch & Download | ZuzoFlix`;
    const description = (loaderData.description ?? `Watch ${loaderData.title} on ZuzoFlix.`).slice(0, 160);
    const image = loaderData.backdrop ?? loaderData.poster;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "video.other" },
        { name: "twitter:card", content: "summary_large_image" },
        ...(image
          ? [
              { property: "og:image", content: image },
              { name: "twitter:image", content: image },
            ]
          : []),
      ],
    };
  },
  component: MoviePage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function MoviePage() {
  const data = Route.useLoaderData();
  const isSeries = data.kind === "series" && data.seasons.length > 0;
  const [season, setSeason] = useState(() => data.seasons[0]?.season ?? 1);
  const [episode, setEpisode] = useState(1);
  const [playing, setPlaying] = useState(false);
  const [quality, setQuality] = useState(0);
  const [subLabel, setSubLabel] = useState("English");

  const se = isSeries ? season : 0;
  const ep = isSeries ? episode : 0;
  const sources = useQuery({ ...englishSourcesQuery(data.id, se, ep), enabled: playing });
  const list = sources.data ?? [];
  const current = list[Math.min(quality, Math.max(0, list.length - 1))];
  const episodesInSeason = data.seasons.find((s) => s.season === season)?.episodes ?? 0;

  const subs = current?.subtitles.filter((t) => t.download) ?? [];
  const chosenSub = subs.find((t) => t.label === subLabel) ?? subs.find((t) => t.label === "English") ?? subs[0];

  return (
    <SiteLayout>
      <div className="mmx-single">
        <div className="mmx-player">
          {!playing && (
            <button
              type="button"
              className="mmx-cover"
              style={data.backdrop ? { backgroundImage: `url("${data.backdrop}")` } : {}}
              onClick={() => setPlaying(true)}
              aria-label={`Play ${data.title}`}
            >
              <span>
                <Play size={20} /> Play{isSeries ? ` S${season} E${episode}` : ""}
              </span>
            </button>
          )}
          {playing && sources.isPending && <div className="mmx-cover">Loading video…</div>}
          {playing && !sources.isPending && !current && (
            <div className="mmx-cover">This title is not available to play yet.</div>
          )}
          {playing && current && (
            <Player
              src={current.playUrl}
              title={isSeries ? `${data.title} — S${season} E${episode}` : data.title}
              poster={data.backdrop}
              subtitles={current.subtitles}
            />
          )}
        </div>

        {isSeries && (
          <div className="mmx-block" style={{ padding: 0 }}>
            <h2>Seasons</h2>
            <div className="mmx-btns">
              {data.seasons.map((s) => (
                <button
                  type="button"
                  key={s.season}
                  className={`mmx-btn${s.season === season ? " on" : ""}`}
                  aria-pressed={s.season === season}
                  onClick={() => {
                    setSeason(s.season);
                    setEpisode(1);
                    setQuality(0);
                  }}
                >
                  Season {s.season}
                </button>
              ))}
            </div>
            <h2>Episodes</h2>
            <div className="mmx-btns">
              {Array.from({ length: episodesInSeason }, (_, i) => i + 1).map((n) => (
                <button
                  type="button"
                  key={n}
                  className={`mmx-btn${n === episode ? " on" : ""}`}
                  aria-pressed={n === episode}
                  onClick={() => {
                    setEpisode(n);
                    setQuality(0);
                    setPlaying(true);
                  }}
                >
                  Ep {n}
                </button>
              ))}
            </div>
          </div>
        )}

        {!playing && (
          <div className="mmx-btns">
            <button type="button" className="mmx-btn" onClick={() => setPlaying(true)}>
              <Download size={15} /> Show download &amp; subtitle links
            </button>
          </div>
        )}

        {playing && list.length > 0 && (
          <div className="mmx-block" style={{ padding: 0 }}>
            <h2>Quality</h2>
            <div className="mmx-btns">
              {list.map((s, i) => (
                <button
                  type="button"
                  key={s.playUrl}
                  className={`mmx-btn${s === current ? " on" : ""}`}
                  aria-pressed={s === current}
                  onClick={() => setQuality(i)}
                >
                  {s.resolution}p
                </button>
              ))}
            </div>
            <h2>Download</h2>
            <div className="mmx-btns">
              {list
                .filter((s) => s.downloadUrl)
                .map((s) => (
                  <a key={s.playUrl} className="mmx-btn" href={s.downloadUrl ?? undefined}>
                    <Download size={15} /> {s.resolution}p{s.size ? ` (${s.size})` : ""}
                  </a>
                ))}
            </div>
            {chosenSub?.download && (
              <>
                <h2>Download subtitle</h2>
                <div className="mmx-subs">
                  <select
                    aria-label="Subtitle language"
                    value={chosenSub.label}
                    onChange={(e) => setSubLabel(e.target.value)}
                  >
                    {subs.map((t) => (
                      <option key={t.url} value={t.label}>
                        {t.label}
                      </option>
                    ))}
                  </select>
                  <a className="mmx-btn" href={chosenSub.download}>
                    <Download size={15} /> Download subtitle (.srt)
                  </a>
                </div>
              </>
            )}
          </div>
        )}

        <div className="sheader">
          <div className="poster">{data.poster && <img src={data.poster} alt={data.title} />}</div>
          <div className="data">
            <h1>{data.title}</h1>
            <p>
              {[data.year, data.kind === "series" ? "TV Series" : "Movie", data.country].filter(Boolean).join(" · ")}
            </p>
            {data.rating && (
              <p>
                <Star size={13} className="mmx-ico" /> {data.rating}
              </p>
            )}
            {data.genre && (
              <p>
                {data.genre.split(" · ").map((g, i) => (
                  <span key={g}>
                    {i > 0 && ", "}
                    <Link to="/english" search={{ genre: g }}>
                      {g}
                    </Link>
                  </span>
                ))}
              </p>
            )}
          </div>
        </div>

        {data.description && (
          <div className="mmx-block" style={{ padding: 0 }}>
            <h2>Synopsis</h2>
            <p>{data.description}</p>
          </div>
        )}
        {data.cast.length > 0 && (
          <div className="mmx-block" style={{ padding: 0 }}>
            <h2>Cast</h2>
            <p>{data.cast.map((c) => (c.character ? `${c.name} (${c.character})` : c.name)).join(", ")}</p>
          </div>
        )}
      </div>
      {data.related.length > 0 && (
        <>
          <header>
            <h2>Similar titles</h2>
          </header>
          <MovieGrid cards={data.related} />
        </>
      )}
    </SiteLayout>
  );
}
