# Emerald Coast Beach Flags Status Viewer

A responsive React web app that displays the latest beach warning flag conditions for **Panama City Beach** (Bay County, Florida) and **South Walton County** (30A, Walton County, Florida).

**Live site:** [https://paulrosenthal.github.io/Flag_Status_Viewer/](https://paulrosenthal.github.io/Flag_Status_Viewer/)

## Features

- Live beach warning flag status cards for Panama City Beach and South Walton County (30A)
- One-click **Refresh Status** control to re-fetch the latest conditions (`cache: 'no-store'`)
- Built-in **Flag Color Guide** covering Green, Yellow, Red, Double Red, and Purple flags
- Local flag status icons and placeholder artwork bundled under `public/img/`
- Responsive layout built with **React 19**, **Vite**, and **Vitest**

## Data Sources

Flag status text is fetched directly from:

- **Panama City Beach:** `https://raw.githubusercontent.com/PaulRosenthal/Panama-City-Beach-Flags-Alexa-Skill/main/current-flag-status.txt`
- **South Walton County (30A):** `https://raw.githubusercontent.com/PaulRosenthal/South-Walton-Beach-Flags-Alexa-Skill/main/current-flag-status.txt`

## Local Development

Install dependencies:

```bash
npm install
```

### Available Scripts

- `npm start` — Starts the Vite development server (`vite`) with hot module replacement.
- `npm test` — Runs the Vitest test suite once (`vitest run`).
- `npm run test:watch` — Runs Vitest in interactive watch mode (`vitest`).
- `npm run build` — Bundles the production app into the `dist/` directory (`vite build`) using `base: '/Flag_Status_Viewer/'` from `vite.config.mjs`.

## Deployment

Pushing to `main` (or manually triggering the workflow) runs `.github/workflows/deploy.yml`, which:

1. Installs dependencies with `npm ci` (Node 22)
2. Runs tests (`npm test`)
3. Builds the production bundle (`npm run build`)
4. Uploads `./dist` and deploys it to **GitHub Pages**

## Related App

For Destin beach flags and iOS Home Screen widgets in addition to Panama City Beach (PCB) and South Walton (30A), see **NW Florida Beach Flags** on the [App Store](https://apps.apple.com/us/app/emerald-coast-beach-flags/id6782753571).
