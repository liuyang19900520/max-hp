# max-hp

Maxwell's personal homepage: portfolio and resume. A **fully static site** — no server, no database. The only runtime dependencies are `next`, `react` and `react-dom`.

## Development

```bash
npm install
npm run dev      # http://localhost:3001
```

## Scripts

| Command             | Purpose                  |
| ------------------- | ------------------------ |
| `npm run dev`       | Dev server (Turbopack)   |
| `npm run build`     | Static export to `out/`  |
| `npm run start`     | Preview the `out/` build |
| `npm run lint`      | ESLint                   |
| `npm run typecheck` | TypeScript type check    |
| `npm run format`    | Prettier                 |

## Layout

```
src/
├── app/            layout.tsx + page.tsx (single page)
├── components/     Header / Portfolio / ReadingShelf / ResumeMenu / GitHub
├── data/           projects.ts  <- portfolio data source
└── styles/         globals.css

public/
├── work/          project illustrations (WebP)
├── *.png           architecture diagrams
└── resume/         resume PDFs / HTML
```

## Adding a project

Append to `projects` in `src/data/projects.ts` and add `public/work/<id>.webp`.
The first project is selected on arrival. The tab strip supports arrows, Home and End.
Technical examples in `Portfolio.tsx` link to a project by ID. Keep the referenced
IDs when reordering projects. The optional `platforms` strings are status labels only.
Use `externalUrl` for the verified destination.

## Reading shelf

The static shelf shows only public books currently marked finished in the WeRead shelf,
not lifetime reading totals. Search locally by title or author. Swipe or use the arrow buttons to browse. The last successful
sync time is shown in Japan time. After 48 hours without an update, a warning appears
without requiring another build. Reduced motion disables smooth scrolling.

Test the sync without a real account with `node --test scripts/sync-weread.test.mjs`.
The release notice `upgrade_info` is advisory. HTTP errors, business errors, malformed
data and ambiguous empty responses leave the previous snapshot intact.

`npm run sync:reading` refreshes `src/data/reading.json` using a private
`WEREAD_API_KEY` environment variable. Only display fields from explicitly public,
finished books are saved. Credentials and private reading records are never exported.
The GitHub workflow runs daily at 06:00 Japan time and can be run manually. Configure
the repository's `WEREAD_API_KEY` Actions Secret before enabling synchronization.
Failed requests preserve the previous book list. Cover images are loaded from the
URLs returned by WeRead, with a title fallback if an image becomes unavailable.

## Deployment

Vercel deployment is configured with GitHub Actions:

| Event               | Result                                      |
| ------------------- | ------------------------------------------- |
| Push to `main`      | `.github/workflows/deploy-vercel.yml` deploys to production |
| Pull request opened | Vercel bot posts the preview link on the PR |

The production workflow requires a GitHub Actions repository secret named `VERCEL_TOKEN` with access to the Vercel account that owns `max-hp`.

Environment variables are configured in the Vercel dashboard. Every variable is prefixed `NEXT_PUBLIC_` and gets inlined into the client bundle, so **never put secrets there** — a static site has nowhere to hide them.

## If a server is ever needed

Remove `output` and `images` from `next.config.ts` to turn this back into a full Next.js app (API routes, SSR, image optimization). Vercel supports that natively with no other changes.
