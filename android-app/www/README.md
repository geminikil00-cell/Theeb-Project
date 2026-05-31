# Theeb Project – Elegant Dashboard Prototype

This repository now contains a clean RTL dashboard implementation inspired by the provided screenshots, with the same main functionality and a more modern/elegant UI.

## Included
- Responsive RTL layout with side navigation and top actions
- Search and type filtering for subscription tables
- Two core data sections:
  - Membership subscriptions nearing expiry
  - Visit-based subscriptions nearing expiry
- KPI summary cards
- Better UI states: loading, empty results, and filtered sections
- Accessibility basics: semantic layout, focus styles, labels, keyboard-usable controls

## Run
Since this is a static web app, open `index.html` directly in your browser.

For local static serving (optional):
```bash
npx serve .
```

For Node-based serving (matches DigitalOcean Web Service):
```bash
npm run build
npm start
```

## Files
- `/home/runner/work/Theeb-Project/Theeb-Project/index.html`
- `/home/runner/work/Theeb-Project/Theeb-Project/styles.css`
- `/home/runner/work/Theeb-Project/Theeb-Project/app.js`

## Notes
- Data is currently mock data in `app.js` and can be replaced with API responses.
- Input is sanitized before HTML rendering to avoid script injection.

## Supabase Connection
1. Open `.env` and fill:
  - `SUPABASE_URL`
  - `SUPABASE_ANON_KEY`
  - Table names (if different from defaults)
2. Run with server mode:
  - `npm run build`
  - `npm start`
3. The app loads `/env.js` at runtime and automatically syncs data from Supabase.

Important:
- `SUPABASE_SERVICE_ROLE_KEY` is backend-only. Do not expose it to frontend code.

## DigitalOcean App Platform
- If deploying as **Static Site**:
  - Build Command: `npm run build`
  - Output Directory: `dist`
- If deploying as **Web Service**:
  - Build Command: `npm run build`
  - Run Command: `npm start`
