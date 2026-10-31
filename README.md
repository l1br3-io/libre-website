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

`just build` produces a static bundle in `dist/` — host it on any static file
server or CDN.
