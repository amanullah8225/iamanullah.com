# Deployment

The site is hosted on Cloudflare. It moved off Vercel on 2026-12-08, and the Vercel project has been deleted.

## How it is served

- `pnpm build` produces a static export in `out/` (`output: 'export'` in `next.config.js`).
- A Cloudflare Worker named `iamanullah` serves `out/` as static assets. It runs no script. The config is in `wrangler.jsonc`:
  - `html_handling: auto-trailing-slash`, so `/about` serves `about.html` and `/about/` redirects to `/about`.
  - `not_found_handling: 404-page`, so unknown paths get `out/404.html` with a 404 status.
  - `routes` attaches `iamanullah.com` to the Worker as a custom domain.
- `public/_redirects` holds the path redirects (`/uses`, `/case-studies-projects`, `/case-studies/:slug`).
- `public/_headers` sets long-lived caching for `/_next/static/*` and a few security headers.
- Images are not optimised (`images.unoptimized`), because a static export has no image server.
- The `*.workers.dev` URL is turned off. Wrangler does that by default once a Worker has a custom domain.

## Deploying

From a machine where Wrangler is logged in to the Cloudflare account that owns the `iamanullah.com` zone:

```sh
pnpm deploy     # pnpm build && wrangler deploy
```

`pnpm start` serves `out/` locally the same way Cloudflare does (`wrangler dev`). There is no CI deploy. Pushing to `main` does not publish anything.

## DNS (Cloudflare zone `iamanullah.com`)

| Record | Value | Notes |
| --- | --- | --- |
| `iamanullah.com` | Worker custom domain | Managed by Wrangler from `wrangler.jsonc`. Don't edit it by hand. |
| `www` | `AAAA 100::`, proxied | Placeholder so Cloudflare answers `www`. The redirect rule below handles every request. |
| `TXT` at the apex | Google and Atlassian site verification | Unchanged by the move. |

### www redirect

A zone Redirect Rule (Rules > Redirect Rules), named **www to apex**:

- When: `http.host eq "www.iamanullah.com"`
- Then: 301 to `concat("https://iamanullah.com", http.request.uri.path)`, keeping the query string.

## Changes made during the move (2026-12-08)

1. Deleted the apex `A iamanullah.com → 216.198.79.1` record, which pointed at Vercel.
2. Ran `wrangler deploy`, which attached `iamanullah.com` to the Worker.
3. Deleted `CNAME www → cname.vercel-dns.com`, which pointed at Vercel.
4. Added the proxied `AAAA www → 100::` record and the **www to apex** redirect rule.

A JSON backup of the DNS records from before the move, and a log of the changes with record and rule IDs, are kept outside the repo, next to the local checkout on Aman's Mac: `iamanullah-dns-backup-2026-12-08.json` and `iamanullah-dns-changes-2026-12-08.txt`.

### Rolling back

Vercel can't be rolled back to, because that project is gone. To take the site off Cloudflare for another host, remove the `routes` entry and the custom domain from the Worker, then point the apex and `www` records at the new host.
