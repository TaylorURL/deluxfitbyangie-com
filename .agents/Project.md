# DeluxFit

One Vite build serves three things: the public site, the client portal at `/portal`, and the coach dashboard at `/admin`. Clients buy a membership or book training, then sign in to see their plan, nutrition, progress, bookings and a message thread with the coach. Supabase handles auth, Postgres, private storage and the backend.

## Commands

```bash
npm install
npm run dev
npm run build     # vite build, then scripts/FirstScreenService.js
npm run lint
npm run format:check
```

- Use Node 22.
- No `.env` is needed. The Supabase URL and publishable key are in `src/services/supabase/SupabaseService.js`. To point a clone at another Supabase project, set `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
- On the dev server, `/portal?demo=1` fills the portal with a sample account, so the design can be checked without a real one. The build leaves it out.

## How the app works

- There is no router library. Public paths are listed in `src/constants/routes/RoutePathConstants.js`. `RouteConstants.js` gives each path a page, `src/utils/routes/RouteUtility.js` matches paths exactly, and `vite.config.js` writes `sitemap.xml` from the same list. To add a page, add a line to both files, and its title and description to `routes` in both languages' `SiteContentConstants.js`.
- After sign-in, `?next=` is followed only when it points to this site and the user's role can open it. `//host` is refused.
- English ships in the entry bundle. Spanish (`src/constants/language/SpanishContentConstants.js`) loads on demand through a dynamic import in `src/services/language/LocaleService.js`. If that import path is wrong, only the Spanish site breaks, and only when it runs, so the build still passes. Load the site in Spanish after moving either file.
- The build draws every public page into its own HTML file (`scripts/FirstScreenService.js`, through `src/services/rendering/PageRenderService.jsx`), with its own head from `src/utils/site/PageHeadUtility.js`. The app then draws the same page over it, so a component's first render can't depend on `window`. The files are in English; a visitor in another language starts from an empty root.
- An unknown address gets `404.html` with a 404 status. The signed-in pages get `app.html`, an empty shell marked `noindex`. `vercel.json` lists their paths, so a new path in `STANDALONE_ROUTES` (`src/App.jsx`) needs adding there too.
- WebGL backgrounds draw a single frame when the browser renders in software (`src/services/rendering/SoftwareRendererService.js`).
- UI components come from `packages/deluxfit-design-system` through the `@deluxfit/ds` alias. They are used straight from source, with no build step.

## Other files

- `Data.md`: read before touching reads, writes, storage, Stripe or the database.
- `EdgeFunctions.md`: read before changing or deploying anything in `supabase/functions/`.
- `DesignSystem.md`: read before changing UI, tokens or anything in `packages/deluxfit-design-system`.
