# Florida’s Emerald Coast

A multi-page coastal guide and live beach flag status viewer for **Destin**, **30A (South Walton)**, and **Panama City Beach**, built with **React 19**, **Vite**, and **Vitest** and hosted on **GitHub Pages**.

**Repository:** [https://github.com/PaulRosenthal/Floridas-Emerald-Coast](https://github.com/PaulRosenthal/Floridas-Emerald-Coast)

## Pages & Features

- **Live Beach Flags (`#/`):** Real-time Gulf warning flag cards for **Destin** (Okaloosa County), **South Walton / 30A** (Walton County), and **Panama City Beach** (Bay County), with dual-flag support when purple marine-life flags are also flying, blended color gradients, and one-click refresh (`cache: 'no-store'`).
- **Destination Guides (`#/destin`, `#/30a`, `#/panama-city-beach`):** Each area's live flag card alongside local highlights, official safety rules, SMS alert codes, and verified resource links.
- **Webcams & Resources (`#/webcams`):** Directory of live beach cameras and official county beach safety pages grouped by region.
- **About, Contact & Privacy (`#/about`, `#/contact`, `#/privacy`):** Site overview, feedback/issue reporting links, and an AdSense-ready privacy policy.
- **Responsive Design:** Sticky mobile-friendly navbar, light and dark mode support, and local flag status icons bundled under `public/img/`.

## Data Sources

Flag status text is fetched directly from **NW Florida Beach Flags**:

- **Destin:** `flag-status/destin.txt`
- **South Walton County (30A):** `flag-status/south-walton.txt`
- **Panama City Beach:** `flag-status/panama-city-beach.txt`

## Local Development

Install dependencies:

```bash
npm install
```

### Available Scripts

- `npm start` — Starts the Vite development server (`vite`) with hot module replacement.
- `npm test` — Runs the Vitest test suite once (`vitest run`).
- `npm run test:watch` — Runs Vitest in interactive watch mode (`vitest`).
- `npm run build` — Bundles the production app into the `dist/` directory (`vite build`) using `base: '/Floridas-Emerald-Coast/'` from `vite.config.mjs`.

## Deployment

Pushing to `main` (or manually triggering the workflow) runs `.github/workflows/deploy.yml`, which installs dependencies (`npm ci`, Node 22), runs `npm test`, builds `./dist`, and deploys to **GitHub Pages**.

When pointing a custom domain (`floridasemeraldcoast.com`) at GitHub Pages, switch `base` in `vite.config.mjs` from `'/Floridas-Emerald-Coast/'` to `'/'`.

## Related App

For iOS Home Screen widgets alongside Destin, 30A (South Walton), and Panama City Beach flags, see **NW Florida Beach Flags** on the [App Store](https://apps.apple.com/us/app/emerald-coast-beach-flags/id6782753571).

## Maintainer

The source code for the Florida’s Emerald Coast website is available on [GitHub](https://github.com/PaulRosenthal/Floridas-Emerald-Coast) and is maintained by **Paul Rosenthal**.
