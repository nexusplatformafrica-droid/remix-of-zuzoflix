import { createFileRoute } from "@tanstack/react-router";

// Same-origin relay for MovieMax subtitle files: their keyless subtitle endpoint sends no CORS
// header, so a <track> pointing at it directly is blocked by the browser. Only that endpoint
// can be fetched through here.
const ALLOWED_PREFIX = "https://www.luofilm.site/api/public/subtitle?";

export const Route = createFileRoute("/api/subtitle")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const target = new URL(request.url).searchParams.get("u") ?? "";
        if (!target.startsWith(ALLOWED_PREFIX) || target.length > 4000) {
          return new Response("Invalid subtitle link", { status: 400 });
        }
        const upstream = await fetch(target);
        if (!upstream.ok) return new Response("Subtitle unavailable", { status: 502 });
        return new Response(upstream.body, {
          headers: {
            "content-type": "text/vtt; charset=utf-8",
            "cache-control": "public, max-age=600",
          },
        });
      },
    },
  },
});
