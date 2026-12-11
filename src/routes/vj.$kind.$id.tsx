import { useState } from "react";
import { createFileRoute, notFound } from "@tanstack/react-router";
import { Download, Play } from "lucide-react";
import { SiteLayout, RouteError, RouteNotFound } from "../components/site/SiteLayout";
import { Player } from "../components/site/Player";
import { lugandaTitleQuery } from "../lib/moviemax.queries";

function parseKind(kind: string): "movies" | "tv-shows" {
  if (kind === "movies" || kind === "tv-shows") return kind;
  throw notFound();
}

export const Route = createFileRoute("/vj/$kind/$id")({
  loader: ({ context, params }) => {
    if (!/^[0-9]{1,12}$/.test(params.id)) throw notFound();
    return context.queryClient.ensureQueryData(lugandaTitleQuery(parseKind(params.kind), params.id));
  },
  head: ({ loaderData }) => {
    if (!loaderData) return { meta: [{ title: "Title — ZuzoFlix" }, { name: "robots", content: "noindex" }] };
    const title = `${loaderData.title}${loaderData.vj ? ` — ${loaderData.vj}` : ""} (Luganda) | ZuzoFlix`;
    const description = (loaderData.description ?? `Watch ${loaderData.title} translated in Luganda on ZuzoFlix.`).slice(0, 160);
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
  component: LugandaTitlePage,
  errorComponent: RouteError,
  notFoundComponent: RouteNotFound,
});

function LugandaTitlePage() {
  const data = Route.useLoaderData();
  const seasons = data.seasons.filter((s) => s.episodes.length > 0);
  const isSeries = seasons.length > 0;
  const [seasonNo, setSeasonNo] = useState(() => seasons[0]?.season ?? 1);
  const [episodeNo, setEpisodeNo] = useState(() => seasons[0]?.episodes[0]?.episode ?? 1);
  const [playing, setPlaying] = useState(false);

  const season = seasons.find((s) => s.season === seasonNo);
  const episode = season?.episodes.find((e) => e.episode === episodeNo);
  const playUrl = isSeries ? (episode?.playUrl ?? null) : data.playUrl;
  const downloadUrl = isSeries ? (episode?.downloadUrl ?? null) : data.downloadUrl;
  const cover = data.backdrop ?? data.poster;

  return (
    <SiteLayout>
      <div className="mmx-single">
        <div className="mmx-player">
          {!playUrl && <div className="mmx-cover">This title is not available to play yet.</div>}
          {playUrl && !playing && (
            <button
              type="button"
              className="mmx-cover"
              style={cover ? { backgroundImage: `url("${cover}")` } : {}}
              onClick={() => setPlaying(true)}
              aria-label={`Play ${data.title}`}
            >
              <span>
                <Play size={20} /> Play{isSeries ? ` S${seasonNo} E${episodeNo}` : ""}
              </span>
            </button>
          )}
          {playUrl && playing && (
            <Player
              src={playUrl}
              title={isSeries ? `${data.title} — S${seasonNo} E${episodeNo}` : data.title}
              poster={cover}
            />
          )}
        </div>

        {isSeries && (
          <div className="mmx-block" style={{ padding: 0 }}>
            <h2>Seasons</h2>
            <div className="mmx-btns">
              {seasons.map((s) => (
                <button
                  type="button"
                  key={s.season}
                  className={`mmx-btn${s.season === seasonNo ? " on" : ""}`}
                  aria-pressed={s.season === seasonNo}
                  onClick={() => {
                    setSeasonNo(s.season);
                    setEpisodeNo(s.episodes[0]?.episode ?? 1);
                  }}
                >
                  {s.title}
                </button>
              ))}
            </div>
            <h2>Episodes</h2>
            <div className="mmx-btns">
              {(season?.episodes ?? []).map((e) => (
                <button
                  type="button"
                  key={e.episode}
                  className={`mmx-btn${e.episode === episodeNo ? " on" : ""}`}
                  aria-pressed={e.episode === episodeNo}
                  onClick={() => {
                    setEpisodeNo(e.episode);
                    setPlaying(true);
                  }}
                >
                  Ep {e.episode}
                </button>
              ))}
            </div>
          </div>
        )}

        {downloadUrl && (
          <div className="mmx-btns">
            <a className="mmx-btn" href={downloadUrl}>
              <Download size={15} /> Download{isSeries ? ` S${seasonNo} E${episodeNo}` : ""}
            </a>
          </div>
        )}

        <div className="sheader">
          <div className="poster">{data.poster && <img src={data.poster} alt={data.title} />}</div>
          <div className="data">
            <h1>{data.title}</h1>
            <p>{[data.year, isSeries ? "TV Series" : "Movie", "Luganda"].filter(Boolean).join(" · ")}</p>
            {data.vj && <p>Translated by {data.vj}</p>}
            {data.genre && <p>{data.genre}</p>}
          </div>
        </div>

        {data.description && (
          <div className="mmx-block" style={{ padding: 0 }}>
            <h2>Synopsis</h2>
            <p>{data.description}</p>
          </div>
        )}
      </div>
    </SiteLayout>
  );
}
