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

## Deploy (Cloudflare Pages)

One-time, by the owner:

1. Create a free Cloudflare account.
2. Workers & Pages → Create → **Pages** → Connect to Git → `moete/pumpy-site` (allow the Cloudflare GitHub app on this repo only).
3. Project name **`pumpy`** (the free address becomes `https://pumpy.pages.dev`). Framework preset: Astro. Build command `npm run build`, output directory `dist`, production branch `main`.
4. If `pumpy` is taken, Cloudflare picks another name: put the address it shows in `SITE_URL` (`src/site.ts`).

After that, every push to `main` deploys, and every pull request gets a preview link. `dist/404.html` is served for unknown pages.

Later, with a bought domain: Pages project → Custom domains → add it (HTTPS is automatic), then update `SITE_URL`.

## Launch day (App Store)

- Replace the TestFlight buttons with the App Store badge.
- Add the Smart App Banner to `src/layouts/Base.astro`: `<meta name="apple-itunes-app" content="app-id=6847191180" />`.
