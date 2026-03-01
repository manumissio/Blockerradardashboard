# Blocker Radar Dashboard

This is a code bundle for Blocker Radar Dashboard. The original project is available at https://www.figma.com/design/gwXwnfBi3uOT1EmkCELPxL/Blocker-Radar-Dashboard.

## Running locally

1. Install dependencies:
   `npm i`
2. Start dev server:
   `npm run dev`
3. Run a production build check:
   `npm run build`

## GitHub Pages (Project Site)

This repo is configured as a project site and deploys from GitHub Actions.

- Expected URL: `https://manumissio.github.io/Blockerradashboard/`
- Vite base path: `/Blockerradashboard/` (configured in `vite.config.ts`)
- Deployment workflow: `.github/workflows/deploy-pages.yml`

### One-time GitHub setup

1. Go to `Settings` -> `Pages`.
2. Under `Build and deployment`, set `Source` to `GitHub Actions`.
3. Push to `main` (or run the workflow manually) to trigger deploy.

### Troubleshooting Pages

- Blank page with `.../src/main.tsx` 404:
  - Pages is serving source files instead of the Vite build output.
  - Ensure `.github/workflows/static.yml` is not present.
  - Ensure only `.github/workflows/deploy-pages.yml` is active for Pages deploys.
- `Site not found · GitHub Pages`:
  - Re-check `Settings -> Pages` source is `GitHub Actions`.
  - Re-run the deploy workflow from the Actions tab.
- Stale page after successful deploy:
  - Hard refresh or open `https://manumissio.github.io/Blockerradashboard/?v=1`.
