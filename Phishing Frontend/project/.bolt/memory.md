# Project memory

## Product intent & audience

- **Phishing Website Detection System** — college AI/ML project; frontend-only client for an existing Python backend + ML model.
- Single-page tool: user enters a URL, frontend POSTs it to the backend, displays the real prediction (legitimate vs. potential phishing).
- Audience: academic evaluation/demonstration; end users checking if a website is legitimate or malicious.

## Brand personality & voice

- Clean, professional, cybersecurity-themed; minimal and trustworthy, not flashy.

## Visual design & UX direction

- Built with Vite + React, plain CSS (Tailwind starter files removed/disabled to avoid warnings), `@/` path alias.
- Palette: white background with navy-blue accents; blue primary action button.
- Result feedback: green shield icon = legitimate, red warning icon = potential phishing; spinner/loading indicator while checking.
- Lucide icons used for shield/warning indicators.
- Layout: everything centered, max content width 850px, single nav bar (project name + Home/About), no oversized headings, no decorative images/animations, no repeated cards, consistent spacing/typography, responsive on mobile and desktop.
- Compact result card sits directly below the URL input.

## Decisions, constraints & rationale

- **No backend, database, auth, or fake predictions** — user's Python backend is authoritative; frontend renders only real API responses.
- API connection isolated in `src/api.js` with a clearly marked endpoint placeholder; expects user to set e.g. `http://localhost:5000/predict`.
- POST via `fetch()` with JSON body `{"url": "..."}`; response parsing is tolerant: reads `prediction` (falls back to `result`/`label`/`status`), optionally displays `confidence`.
- User asked for plain CSS, so Tailwind classes are not used in the app.
- Run locally: `npm install`, then `npm run dev` (Vite default port 5173).
- Known caveat communicated: backend must enable CORS (e.g. `flask-cors`) or browser requests will fail.

## Open questions & assumptions

- Exact backend response schema unconfirmed (assumed `prediction`/`result`/`label`/`status` + optional `confidence`); may need adjustment once user shares the real payload.
- Whether the backend expects any fields beyond `url` (e.g. features) is unknown.
- Deployment target (local demo only vs. hosted) not yet specified.