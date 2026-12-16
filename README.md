# digitalnomad.sh

Website for Digital Nomad LLC: active systems (Phronarch, Living Systems LSM/LSA, HumSynth,
ShelterSource), the Living Systems method, services, and contact.

## How it works

Same zero-JS pipeline as psycry.com: React 19 renders every page at build time, and **no
JavaScript ships to the browser**. `vite build` bundles `src/styles.css` and the self-hosted Space
Grotesk and JetBrains Mono fonts; `vite build --ssr` compiles `src/entry-server.tsx`; then
`scripts/prerender.mjs` writes `index.html` and `404.html` and audits `dist/`. The build fails on any
JavaScript, placeholder text, secret-shaped string, file over 25 MiB, non-https URL, or unresolved
link or `#fragment`. The contact form is a plain HTML POST to Formspree, so it works without
JavaScript (Formspree shows its own confirmation page).

## Commands

| Command | What it does |
| --- | --- |
| `npm run build` | Typecheck, build, prerender, and audit into `dist/` |
| `npm run lint` | ESLint with type-aware rules, zero warnings allowed |
| `npm run check` | `lint`, then `build` |
| `npm run preview` | Serve `dist/` with `wrangler dev`, applying `_headers` and 404 handling |
| `npm run deploy:cloudflare` | `check`, then `wrangler deploy` (Worker `digitalnomad-sh`) |
| `npm run deploy` | `check`, then publish `dist/` to the `gh-pages` branch (psycry.github.io) |

Copy lives in `src/content.ts`; `src/guards.ts` rejects empty text, bad ids, and non-https links at
build time. `public/_headers` sets a strict CSP (`form-action` allows only Formspree), HSTS, and the
other security headers. Source artwork not served by the site lives in `design/`.

## Hosting and DNS

Live now at https://digitalnomad-sh.psycry-com.workers.dev (Cloudflare) and https://psycry.github.io
(GitHub Pages). The domain is still a GoDaddy masked-forward frame around psycry.github.io, which
hides the real page from search engines and phones. **Do not add `public/CNAME`** while that frame
exists — it would create a redirect loop.

Cutover to Cloudflare:

1. Cloudflare dashboard → Add a domain → `digitalnomad.sh` (Free plan); note the two
   `*.ns.cloudflare.com` nameservers.
2. GoDaddy → digitalnomad.sh → Nameservers → "I'll use my own" → enter those two. Remove the
   GoDaddy forwarding.
3. Once the zone is Active, add to `wrangler.toml` and run `npm run deploy:cloudflare`:
   ```toml
   routes = [
     { pattern = "digitalnomad.sh", custom_domain = true },
     { pattern = "www.digitalnomad.sh", custom_domain = true },
   ]
   ```
4. Verify: `curl -sI https://digitalnomad.sh/ | grep -iE '^(HTTP|content-security-policy)'`.

The `nomad-nexus/` directory is a legacy Next.js prototype and is not part of the build.
