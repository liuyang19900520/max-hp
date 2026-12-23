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
├── components/     NextLogo / Portfolio / ResumeMenu
├── data/           projects.ts  <- portfolio data source
└── styles/         globals.css

public/
├── *.png           architecture diagrams
└── resume/         public HTML résumés
```

## Adding a project

Edit `src/data/projects.ts` only — append an entry to the `projects` array and the UI picks it up; no component changes needed. Field documentation lives in that file. Put architecture diagrams in `public/` and set `architectureImage` to a path starting with `/`.

## Reading shelf

The homepage ends with a looping, horizontally scrollable shelf of public finished
WeRead books, including cover images. It supports touch, arrow buttons, and slow
automatic scrolling; hover or keyboard focus pauses it. Reduced-motion preferences
disable automatic scrolling by default.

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
