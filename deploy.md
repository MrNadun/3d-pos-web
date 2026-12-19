# Deployment

This repo is a pnpm workspace containing a Vite SPA (`artifacts/zyphrapos`), an Express API
(`artifacts/api-server`), and shared libs (`lib/*`).

**Only the SPA is wired up for hosting today.** `netlify.toml` and `vercel.json` both build and
publish just `artifacts/zyphrapos`. The API server needs its own host + Postgres and is not
covered by either config.

## Prerequisites

- Node.js 20+ (repo is developed on Node 24)
- pnpm (`corepack enable pnpm`). `pnpm install` is required — the root `preinstall` hook hard-fails
  on npm and yarn.

## Layout

| Path                              | Deploys to                       |
| --------------------------------- | -------------------------------- |
| `artifacts/zyphrapos`             | Static host (Netlify / Vercel)   |
| `artifacts/api-server`            | Long-running Node service        |
| `artifacts/mockup-sandbox`        | Not deployed (design sandbox)    |
| `lib/api-spec`, `lib/api-zod`, `lib/api-client-react` | Libraries, consumed at build time |
| `lib/db`                          | Drizzle schema + client          |

## Build output

```
pnpm --filter @workspace/zyphrapos run build   # -> artifacts/zyphrapos/dist/public
```

`vite.config.ts` hardcodes `outDir` to `dist/public`, so the publish directory is
`artifacts/zyphrapos/dist/public` on every host.

## SPA routing

Client-side routing (wouter) requires all paths to serve `index.html`. Both host configs already do
this (`netlify.toml` redirect `/* -> /index.html` 200, `vercel.json` rewrite `/(.*) -> /index.html`).
If you deploy elsewhere, replicate it.

## Environment variables

Frontend build:

| Var        | Value  | Notes                                            |
| ---------- | ------ | ------------------------------------------------ |
| `PORT`     | `3000` | Dev/preview server port only                      |
| `BASE_PATH` | `/`   | Vite `base`; only change for a subpath deployment |

API server runtime:

| Var            | Required | Notes                                                    |
| -------------- | -------- | -------------------------------------------------------- |
| `DATABASE_URL` | yes      | Postgres connection string; `lib/db` throws without it    |
| `PORT`         | yes      | API server throws on start if missing/invalid             |
| `LOG_LEVEL`    | no       | pino level, defaults to `info`                            |

The API enables unrestricted `cors()`, so it will accept browser requests from any origin.

## Netlify

```bash
pnpm dlx netlify-cli login
pnpm dlx netlify-cli deploy --build          # draft
pnpm dlx netlify-cli deploy --build --prod   # production
```

Or connect the git repo in the Netlify UI. Build settings are already in `netlify.toml`; the
publish directory is `artifacts/zyphrapos/dist/public`.

## Vercel

```bash
pnpm dlx vercel link
pnpm dlx vercel                 # preview
pnpm dlx vercel --prod          # production
```

Build settings come from `vercel.json`.

## API server

Not deployable as-is via the static host configs. Build and run it on a service that supports long-
lived Node processes (Fly.io, Railway, Render, a VM):

```bash
pnpm --filter @workspace/api-server run build   # esbuild -> dist/index.mjs
pnpm --filter @workspace/api-server run start   # node --enable-source-maps dist/index.mjs
```

Set `PORT`, `DATABASE_URL`, `LOG_LEVEL` in the service's env config. Routes are mounted under
`/api`.

Push the DB schema once against the production database:

```bash
pnpm --filter @workspace/db run push
```

## Gotchas

- **pnpm only.** The root `preinstall` deletes `package-lock.json`/`yarn.lock` and exits non-zero
  unless the installer is pnpm. `npm run build` will not work.
- **Release-age gate.** `pnpm-workspace.yaml` sets `minimumReleaseAge: 1440`, so new dependency
  versions can't be installed for 24h. A build failing on a version you just saw published is
  usually this.
- **`ss` and `files` paths.** `@assets` resolves to `../../attached_assets`, which doesn't exist in
  this checkout. Any build that actually imports an `@assets/*` file will fail; static assets are
  expected under `artifacts/zyphrapos/public`.
- **Host build command only builds the SPA,** not the API. `pnpm run build` at the root runs a
  full typecheck plus every package build — use it to verify locally, but don't point a static host
  at it.
- **The frontend doesn't call the API yet** — `@workspace/api-client-react` isn't imported anywhere
  under `artifacts/zyphrapos/src`. The SPA works fully static.