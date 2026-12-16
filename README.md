# digitalnomad.sh — Digital Nomad LLC

Source for the public website of Digital Nomad LLC (<https://digitalnomad.sh>): a single-page site covering the company's active systems (Phronarch, Living Systems LSM/LSA, HumSynth audio-to-MIDI R&D, ShelterSource), the Living Systems method, services, and contact.

## Stack

React 18 · TypeScript (strict) · Vite 4 · Tailwind CSS 3 · ESLint. Builds to static files in `dist/`, published to the `gh-pages` branch (GitHub Pages).

## Commands

| Command             | Purpose                                         |
| ------------------- | ----------------------------------------------- |
| `npm run dev`       | Local dev server on port 3000                   |
| `npm run lint`      | ESLint (TypeScript + React hooks rules)         |
| `npm run typecheck` | Strict TypeScript check                         |
| `npm run build`     | Type-check, then production build into `dist/`  |
| `npm run preview`   | Serve the production build locally              |
| `npm run deploy`    | Build and publish `dist/` to the `gh-pages` branch |

## Layout

- `src/content.ts` — all site copy (navigation, systems, method, services, about, FAQ, contact details). Edit copy here; sections render from it.
- `src/sections/` — page sections, in page order; each section's `id` doubles as its URL anchor (`#products`, `#method`, `#services`, `#about`, `#contact`).
- `src/components/` — header (with mobile menu), footer, logo, buttons, FAQ disclosure.
- `public/` — files served as-is: logos/favicon, `robots.txt`, `sitemap.xml`, `404.html`, `app-ads.txt`.
- `design/` — GIMP source files; not deployed.
- `nomad-nexus/` — separate legacy Next.js/Makeswift experiment; not part of this build.

The contact form posts to Formspree; no server code or secrets live in this repository.

## Custom domain

The site is built for `https://digitalnomad.sh/` (canonical URL, Open Graph tags, sitemap). Serving it there requires GitHub Pages custom-domain DNS at the registrar — apex `A` records to `185.199.108.153`, `185.199.109.153`, `185.199.110.153`, `185.199.111.153` (plus the matching `AAAA` records), and `www` as a `CNAME` to `psycry.github.io` — together with a `public/CNAME` file containing `digitalnomad.sh` so each `gh-pages` deploy keeps the domain. Do not add `public/CNAME` before the DNS cutover: while the registrar still frame-forwards digitalnomad.sh to psycry.github.io, it would create a redirect loop.
