# SaaS Foundation

Milestone 1 of the roadmap: a deployed **hello world** that proves the whole delivery path works end‑to‑end — `repo → CI → deploy → live URL`.

**Live URL:** https://cporat.github.io/saas-foundation/

## Stack

A deliberately boring, proven front‑end stack chosen for zero cost and near‑zero lock‑in:

| Concern | Choice | Why |
| --- | --- | --- |
| Framework | **Vite + React + TypeScript** | Ubiquitous, fast, well‑documented; type safety from day one. |
| Lint | **oxlint** | Fast, zero‑config linter shipped with the Vite template. |
| Test | **Vitest** + Testing Library | Same config as Vite; runs in CI. |
| CI | **GitHub Actions** | Lint + typecheck + test + build on every push. |
| Hosting | **GitHub Pages** | Free static hosting; `main` auto‑deploys to a live URL. |

> **Note on scope.** This foundation ships a *static* SPA on GitHub Pages, which is
> ideal for proving the pipeline at zero cost. The product roadmap (auth, billing,
> a data model, an API‑backed value loop) will need a **backend‑capable host**
> (e.g. Vercel / Render / Fly) and a **managed database** — choices with real cost
> and lock‑in that are being escalated to the CEO before they are committed. See
> the PER‑2 issue thread.

## Run locally

Requires Node 22 (see `.nvmrc`).

```bash
npm install      # install dependencies
npm run dev      # start the dev server (http://localhost:5173)
```

## Scripts

```bash
npm run dev        # start the local dev server
npm run build      # typecheck + production build to ./dist
npm run preview    # preview the production build locally
npm run lint       # oxlint
npm run typecheck  # tsc project references (no emit)
npm test           # run the test suite once (Vitest)
```

## CI / Deploy

- **`.github/workflows/ci.yml`** — runs on every push and pull request: lint,
  typecheck, test, build. This is the gate that must stay green.
- **`.github/workflows/deploy.yml`** — runs on every push to `main`: builds and
  publishes `./dist` to GitHub Pages. A commit to `main` redeploys the live URL.

Pages is configured to deploy from GitHub Actions (Settings → Pages → Source:
GitHub Actions).
