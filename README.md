# L1br3

L1br3 builds open-source tools that empower users, respect privacy, and remain
accessible to all — no paywalls, no tracking, just useful code.

This repository is the source of [l1br3.com](https://l1br3.com), the project's
landing page.

## Stack

- React 18 + TypeScript, built with Vite
- Tailwind CSS for styling, framer-motion for animation, lucide-react for
  icons

## Getting started

```bash
npm install
just dev      # serve the site locally
just check    # verification gate: lint + production build
```

## Deployment

The site deploys to Vercel from the pre-built `dist/` bundle, so what `just
check` verified is what ships:

```bash
just deploy           # check, then production deploy to l1br3.com
just deploy-preview   # check, then a temporary preview URL (not production)
npx vercel rollback   # roll production back to the previous deployment
```

One-time setup: run `npx vercel login`, answer the project-link prompts on
the first deploy, then attach the `l1br3.com` custom domain in the Vercel
dashboard (keep Vite's `base` at `/`). The SPA fallback — non-asset requests
served `/index.html` — comes from the rewrite in `vercel.json`. Hosting
anywhere else works too: `just build` output is a plain static bundle; the
host just needs the same SPA fallback. After the first production deploy,
submit `https://l1br3.com/sitemap.xml` in Google Search Console to start
crawl monitoring.

