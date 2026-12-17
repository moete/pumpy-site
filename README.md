# Pumpy website

The showcase site for Pumpy, the iPhone training log: home, support and privacy pages, in English (`/`) and French (`/fr`). The App Store listing links to `/support` and `/privacy`.

Static [Astro](https://astro.build) site, no client JavaScript, no cookies, no analytics. Deployed on Cloudflare.

## Work on it

```sh
npm install
npm run dev        # http://localhost:4321
npm run ci         # astro check + Prettier + build + link check (run before every PR)
```

- Words: `src/i18n/en.json` and `fr.json` (every string in both). Never hard-code text in a page.
- Owner facts (domain, contact email, name, privacy date): `src/site.ts`.
- App screenshots: `src/assets/screens/<en|fr>/<shot>.png`, full size from the simulator (1206 × 2622). Astro makes the WebP sizes. A missing French shot falls back to English.
- The privacy text follows `docs/app-store/privacy-policy.md` in the app repo (`moete/logbook`): change both together, and update `PRIVACY_UPDATED`.
- Brand: `docs/brand.md` in the app repo. Orange text on light backgrounds is `#A84E1C` (contrast AA).

## Deploy (Cloudflare)

One-time, by the owner:

1. Create a free Cloudflare account.
2. Buy the domain (Cloudflare Registrar sells at cost and sets up DNS by itself).
3. Workers & Pages → Create → Import a repository → `moete/pumpy-site` (allow the Cloudflare GitHub app on this repo only).
   - Build command: `npm run build` · Deploy command: `npx wrangler deploy` (reads `wrangler.jsonc`).
4. In the Worker's Settings → Domains & Routes, add the domain (HTTPS is automatic), and `www` redirecting to it.
5. Put the domain in `SITE_URL` (`src/site.ts`).

After that, every push to `main` deploys, and every pull request gets a preview link.

## Launch day (App Store)

- Replace the TestFlight buttons with the App Store badge.
- Add the Smart App Banner to `src/layouts/Base.astro`: `<meta name="apple-itunes-app" content="app-id=6847191180" />`.
