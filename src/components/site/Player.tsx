import { lazy, Suspense } from "react";

// Mux Player is a browser-only web component: load it lazily so server rendering never evaluates it.
const MuxPlayer = lazy(() => import("@mux/mux-player-react"));

export type PlayerSubtitle = { label: string; url: string };

export function Player({
  src,
  title,
  poster,
  subtitles = [],
}: {
  src: string;
  title: string;
  poster?: string | null;
  subtitles?: PlayerSubtitle[];
}) {
  return (
    <Suspense fallback={<div className="mmx-cover">Loading player…</div>}>
      <MuxPlayer
        key={src}
        src={src}
        title={title}
        streamType="on-demand"
        autoPlay
        playsInline
        crossOrigin="anonymous"
        accentColor="#e50914"
        disableTracking
        {...(poster ? { poster } : {})}
        style={{ width: "100%", height: "100%", display: "block" }}
      >
        {subtitles.map((t) => (
          <track key={t.url} kind="subtitles" label={t.label} src={t.url} default={t.label === "English"} />
        ))}
      </MuxPlayer>
    </Suspense>
  );
}
