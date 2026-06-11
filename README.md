# Absolute Pace

Website for Absolute Pace. Built with Vite + React + TypeScript (same stack as
the `gchc` project). Currently a bare scaffold ready to iterate on.

## Develop

```bash
pnpm install
pnpm dev      # local dev server with HMR
pnpm build    # type-check + production build to dist/
pnpm lint     # eslint
pnpm preview  # serve the production build locally
```

## Deployment

`.github/workflows/deploy.yml` builds and publishes to GitHub Pages on pushes
to `main`. Vite's `base` is set to `/absolute-pace/` in `vite.config.ts`; if
the repo name or hosting path differs, update it (use `/` for a custom domain
and add a `public/CNAME`).
