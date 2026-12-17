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

## Deploy (Cloudflare Workers)

The site is the Worker **`pumpy-site`**, connected to this repo (Workers & Pages → Import a repository). On every push to `main`, Cloudflare runs `npm run build`, then `npx wrangler deploy`, which uploads `dist/` as static assets (`wrangler.jsonc`). Pull requests get a preview link. `dist/404.html` is served for unknown pages.

- Domain: **https://heypumpy.com**, a custom domain on the Worker (Settings → Domains & Routes); `www.heypumpy.com` too. It must match `SITE_URL` in `src/site.ts`.
- Free address, still working: `https://pumpy-site.moetez-bkr.workers.dev`.
- Email: `support@heypumpy.com` (Google). Its MX and TXT records must stay in the domain's DNS.

## Launch day (App Store)

- Replace the TestFlight buttons with the App Store badge.
- Add the Smart App Banner to `src/layouts/Base.astro`: `<meta name="apple-itunes-app" content="app-id=6847191180" />`.
