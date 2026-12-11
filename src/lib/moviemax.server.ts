// Built-in server-only key so the site works on hosts without a configured secret (e.g. Cloudflare).
const MOVIEMAX_FALLBACK_KEY = "mmx_adm_eyJ0IjoiYWRtaW4iLCJ2IjoxNzk0NzI5Mzg5NTU1fQ.8jHPUEESDR6tUAlxVOP0xgcO1Xd3A7_rbUp6RvIPNCY";
// Server-only MovieMax client. The API key is read from the environment per call.
const BASE = "https://www.luofilm.site/api/public/v1";

export class MmxError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.status = status;
  }
}

export async function mmx<T>(path: string): Promise<T> {
  const key = process.env["MOVIEMAX_API_KEY"] || MOVIEMAX_FALLBACK_KEY;
  if (!key) throw new MmxError(500, "MOVIEMAX_API_KEY is not set");
  const res = await fetch(BASE + path, {
    headers: { Authorization: `Bearer ${key}`, Accept: "application/json" },
  });
  const body = (await res.json().catch(() => null)) as { ok?: boolean; data?: T; error?: string } | null;
  if (!res.ok || !body?.ok) {
    console.error("MovieMax request failed", path, res.status, body?.error);
    throw new MmxError(res.status, body?.error ?? "MovieMax request failed");
  }
  return body.data as T;
}

export type Card = {
  id: string;
  lang: "english" | "luganda";
  kind: "movie" | "series";
  title: string;
  year: string | null;
  poster: string | null;
  backdrop: string | null;
  rating: string | null;
  genre: string | null;
  vj: string | null;
};

export type RawCatalog = {
  id: string | number;
  title: string;
  type?: string | null;
  year?: string | number | null;
  poster?: string | null;
  backdrop?: string | null;
  rating?: string | number | null;
  genre?: string | null;
};

export type RawLuganda = {
  id: string | number;
  kind?: string | null;
  title: string;
  description?: string | null;
  poster?: string | null;
  backdrop?: string | null;
  rating?: string | number | null;
  year?: string | number | null;
  vj?: string | null;
  genre?: string[] | string | null;
  playUrl?: string | null;
  downloadUrl?: string | null;
};

function cleanRating(r: string | number | null | undefined): string | null {
  if (r === null || r === undefined) return null;
  const n = Number(r);
  if (!Number.isFinite(n) || n <= 0) return null;
  return n.toFixed(1);
}

export function englishCard(r: RawCatalog): Card {
  return {
    id: String(r.id),
    lang: "english",
    kind: r.type === "series" ? "series" : "movie",
    title: r.title,
    year: r.year ? String(r.year) : null,
    poster: r.poster ?? null,
    backdrop: r.backdrop ?? null,
    rating: cleanRating(r.rating),
    genre: r.genre ?? null,
    vj: null,
  };
}

export function lugandaCard(r: RawLuganda): Card {
  const genre = Array.isArray(r.genre) ? r.genre.join(" · ") : (r.genre ?? null);
  return {
    id: String(r.id),
    lang: "luganda",
    kind: r.kind === "series" ? "series" : "movie",
    title: r.title,
    year: r.year ? String(r.year) : null,
    poster: r.poster ?? null,
    backdrop: r.backdrop ?? null,
    rating: cleanRating(r.rating),
    genre: genre || null,
    vj: r.vj ?? null,
  };
}

export function dedupe(cards: Card[]): Card[] {
  const seen = new Set<string>();
  return cards.filter((c) => {
    const k = `${c.lang}:${c.kind}:${c.id}`;
    if (seen.has(k)) return false;
    seen.add(k);
    return true;
  });
}

/**
 * The API answers with media links under /api/public/v1/media/, which require the key.
 * The same files are served without a key under /api/public/ (per the MovieMax docs), so
 * links are rewritten here before they reach the browser and the key stays on the server.
 */
export function publicMedia(url: string | null | undefined): string | null {
  if (!url) return null;
  return url.replace("/api/public/v1/media/", "/api/public/");
}
