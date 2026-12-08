# iamanullah.com

Portfolio and resume site for Aman Ullah, built with Next.js (App Router), TypeScript and Tailwind CSS. Every page is static. All content comes from one data file, so the site and the resume layouts never disagree.

## Running it

```sh
pnpm install
pnpm dev        # http://localhost:3000
pnpm build      # static export to out/
pnpm start      # serve out/ locally the way Cloudflare does (wrangler dev)
pnpm deploy     # build, then deploy to Cloudflare Workers
pnpm test       # Jest
pnpm lint
pnpm type-check
```

Node 22 and pnpm 10 are expected (see `package.json`).

## Hosting

The site is a static export (`output: 'export'`) served by a static-assets-only Cloudflare Worker, configured in `wrangler.jsonc`. Redirects live in `public/_redirects` and response headers in `public/_headers`. Images are served as they are (`images.unoptimized`), since a static export has no image server. See [DEPLOYMENT.md](DEPLOYMENT.md) for deploying, DNS and the www redirect.

## Where things live

| What | Where |
| --- | --- |
| Resume content, jobs, projects, page copy | `src/data/aman_ullah_resume_data.ts` |
| Navigation, contact links, CV download | `src/data/site.ts` |
| Stack page grouping | `src/data/stack.ts` |
| Resume layouts | `src/components/templates/Resume/`, listed in `src/data/resumeVariants.tsx` |
| Colour tokens (light and dark) | `src/styles/index.css` |
| Type scale, spacing, Tailwind theme | `tailwind.config.js` |
| Font (Basier Circle) | `src/app/fonts/`, loaded in `src/app/layout.tsx` |

## Project screenshots

Each project in the data file has a `cover` with a `kind`:

- `project`: a screenshot of the delivered work. Use this for real screenshots.
- `live-site`: the client's site as it looks today, which may not be the work itself. Add a `caption` saying so.
- `placeholder`: a stand-in image from `public/assets/work/<slug>.svg`.

To replace a placeholder, put the screenshot in `public/assets/work/`, then update that project's `cover.src`, `width`, `height` and set `kind: 'project'`. A 1440 by 900 image fits the cards best.

`node scripts/capture-screenshots.mjs` re-captures the live-site screenshots with a local Chrome.

## Resume PDFs

The download button on each resume layout serves a static PDF from `public/downloads/`. Regenerate them whenever the resume data changes, then commit the files:

```sh
pnpm build && pnpm resume:pdf
```

The script serves `out/` with `wrangler dev` on a spare port and prints each layout with a local Chrome. Set `PUPPETEER_EXECUTABLE_PATH` if Chrome is not in a standard location.

The main "Download CV" button serves `public/Aman-Ullah-Resume-7.pdf`, which is maintained by hand.
