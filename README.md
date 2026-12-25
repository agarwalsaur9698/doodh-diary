# Doodh Diary

Simple, offline-first daily milk packet tracker and monthly bill calculator (PWA).

## Features
- 1-tap daily logging with large `−` / `+` buttons and quick chips (`0`, `Usual`, `+1 Extra`)
- Per-day price snapshot (price hikes never overwrite past bills)
- Optional multiple milk types and half-packet (`0.5`) steps
- Interactive monthly calendar register with notes and per-day rate overrides
- Monthly bill summary split by rate tier, Paid status toggle, WhatsApp share, Copy, and CSV export
- English / हिन्दी (`EN / हि`) toggle
- Local storage with JSON backup & restore
- Installable to Android & iPhone home screens; works offline

## Hosting on GitHub Pages
1. Push this folder to a GitHub repository (e.g., `milk-tracker`).
2. Go to **Settings → Pages → Build and deployment**.
3. Set **Source** to **Deploy from a branch**, select **Branch: `main`**, folder **`/ (root)`**, and click **Save**.
4. Open the generated `https://<username>.github.io/<repo>/` URL on the phone and tap **Add to Home Screen** / **Install App**.

## Updating Later
When pushing updates to the live site, bump `CACHE_NAME` in `sw.js` (e.g., `doodh-diary-v1` → `doodh-diary-v2`) so installed phones pull the latest version automatically while keeping saved records intact.
