## Project rules

- MovieMax API calls go only through `src/lib/moviemax.server.ts` (`mmx()`), exposed via server functions in `src/lib/moviemax.functions.ts`; the key is read from `process.env["MOVIEMAX_API_KEY"]`, falling back to a built-in constant in that file (owner request, so Cloudflare deploys work without a secret). Why: the key must never reach browser code.
- Pages render inside `SiteLayout` (`src/components/site/SiteLayout.tsx`), which injects the imported theme CSS (`src/styles/pages/index.css`) plus `extra.css`; new UI reuses the theme's class names. Why: the imported site look lives in that raw stylesheet, not in Tailwind tokens.
- Query option factories live in `src/lib/moviemax.queries.ts`; loaders `ensureQueryData` them and page components read `Route.useLoaderData()`. Why: the query cache is not dehydrated to the browser, so `useSuspenseQuery` refetches during hydration and mismatches.
- Video playback uses the shared `Player` (`src/components/site/Player.tsx`, lazy-loaded Mux Player); never a bare `<video>`. Why: Mux Player is browser-only and must not be evaluated during server rendering.

<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->
- Login UI is `src/components/site/LoginModal.tsx`, opened from `SiteLayout`; its submit/Google handlers are unwired placeholders. Why: the owner will bring their own database; Lovable Cloud (`src/integrations/supabase/*`) is enabled but must stay unused.
- English browse filter values come from `getFilters` (`/moviebox/genres`) via `filtersQuery`; layout code reads them only after mount. Why: values must track MovieMax without a hydration mismatch.
- App installation is manifest-only and triggered by the browser's `beforeinstallprompt`; do not add an app-shell service worker or offline caching without an explicit offline request. Why: the owner wants a direct native install action, not installation instructions or offline behavior.
- Luganda browsing derives VJ/genre options and filters before pagination from MovieMax's whole Luganda catalog, using the shared pure filter helpers. Why: filtering only one API page would miss matching titles elsewhere in the catalog.
