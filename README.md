# digitalnomad.sh

Website for Digital Nomad LLC: active systems (Phronarch, Living Systems Methodology (LSM) & Living Systems Architecture (LSA), HumSynth,
ShelterSource), the Living Systems Methodology, services, and contact.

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

`npm run deploy:cloudflare` runs the checks, then publishes `dist/` to the Cloudflare Worker
`digitalnomad-sh`. `wrangler.toml` attaches `digitalnomad.sh` and `www.digitalnomad.sh` as custom
domains and keeps https://digitalnomad-sh.psycry-com.workers.dev enabled.

DNS (moved 2026-12-16): the zone is on Cloudflare (Free plan, nameservers `collins` / `rory`
`.ns.cloudflare.com`); GoDaddy is still the registrar, and the old masked-forward records were
deleted. Some filtered networks block the whole `.sh` TLD (connection reset on the TLS hello), so
check the domain from an unfiltered network.

`npm run deploy` still publishes to GitHub Pages (https://psycry.github.io). That copy no longer
backs the domain; don't add `public/CNAME` unless GitHub Pages should take the domain back.

Open items: redirect `www` to the apex (Cloudflare Redirect Rule, as in the psycry.com README), and
decide whether to keep the GitHub Pages copy.

Verify (from an unfiltered network):

```sh
curl -sI https://digitalnomad.sh/ | grep -iE '^(HTTP|content-security-policy)'
```

The `nomad-nexus/` directory is a legacy Next.js prototype and is not part of the build.
