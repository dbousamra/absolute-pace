# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project state

`absolute-pace` is the website for **Absolute Pace** — a **Vite + React 19 + TypeScript** single-page app using the same stack and tooling as the `gchc` project. It is currently a bare scaffold (`App.tsx` renders a heading and nothing else); content and design are yet to be built.

## Commands

Uses **pnpm** (see `packageManager` in `package.json`).

- `pnpm dev` — start the Vite dev server with HMR
- `pnpm build` — type-check the whole project (`tsc -b`) then produce a production build (`vite build`)
- `pnpm lint` — run ESLint over the repo
- `pnpm preview` — serve the production build locally

There is no test runner configured yet.

## Build / type-checking layout

TypeScript uses project references (`tsconfig.json` references `tsconfig.app.json` for `src/` and `tsconfig.node.json` for Vite config). Because of this, `pnpm build` runs `tsc -b` rather than a plain `tsc`. When adding a test runner or other tool that needs its own compilation context, extend this reference structure rather than collapsing it into one tsconfig.

## Entry points

- `index.html` mounts `#root` and loads `src/main.tsx`
- `src/main.tsx` renders `<App />` inside `<StrictMode>`
- Static assets in `public/` are served at the root path; Vite `base` is `/absolute-pace/` (see `vite.config.ts`)
- Deployment: `.github/workflows/deploy.yml` publishes `dist/` to GitHub Pages on pushes to `main`
