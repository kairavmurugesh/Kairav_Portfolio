# Kairav G.M. — Engineering Portfolio

The existing React, Vite and TypeScript application with a light editorial homepage, five engineering case studies, authentic demonstration media, and a verified academic certificate.

## Run locally

Use Node.js 20.19+ or 22.12+.

```sh
npm ci
npm run dev
```

Validation and production preview:

```sh
npm run lint
npm run typecheck
npm run build
npm run preview
```

## Deploy when ready

Set `VITE_SITE_URL` to the production HTTPS origin in `.env.production`, then run `npm run build`. Upload `dist/` to a static host that serves directory indexes and treats `404.html` as the error page. The build generates HTML for the homepage, the project index and each of the five case studies, plus canonical metadata and a sitemap when the origin is configured. The existing health case-study URL is `/projects/kai/`. The contact link defaults to the portfolio email and can be overridden with `VITE_CONTACT_EMAIL`.

## Content and media

- `src/data/projects.json` holds the approved project headlines and source-checked engineering content.
- `src/CaseStudy.tsx` provides the scroll-controlled KAI showcase and the distinct browser simulations. The simulations are illustrative and the recordings show the actual products.
- `public/images/projects/` holds the source-matched posters, recordings and KAI presentation boards. Sleep Target is explained from Swift source while a matching screen capture is pending.
- `public/images/personal/` holds the formal portrait, tennis photography and fitness media. The About ID textures use the same formal portrait.
- `public/images/academic-excellence.webp` is the optimized photo of the original Woxsen certificate. The homepage opens it with an accessible native dialog.

## Media refinement

Journey includes the two-column Academic Excellence exhibit and a full-resolution certificate viewer. The original certificate photograph and tennis recording are preserved at their supplied locations. The website uses optimized WebP copies and a browser-ready H.264 edit of the tennis point. Skills leads into a standalone physical ID scene. Tennis and training use distinct editorial layouts and normal playback controls.
