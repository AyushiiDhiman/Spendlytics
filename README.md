# Spendlytics 💰 (Glass edition)

AI-assisted expense tracker. React + Express + MongoDB, with a glassmorphism UI.

## What changed in this version
- **No JWT / accounts.** Removed signup, login, bcrypt, jsonwebtoken and protected routes.
  Each browser gets a random workspace id (`localStorage`) sent as `x-workspace-id`;
  the server scopes every query to it. This is *isolation by an unguessable id, not authentication*:
  anyone who has your id can read that workspace, and clearing site data starts a new empty one.
  If you later need real multi-device accounts, re-add auth.
- **Glassmorphism UI:** frosted translucent panels, animated gradient orbs with pointer parallax,
  cursor-following highlight on cards.
- **More interactive:** animated stat counters, chip-based category picker, click a pie slice to filter,
  search + sort + category filter, CSV export, toast with **Undo** after delete,
  typewriter AI insight, Category/Monthly chart toggle.
- **Backend robustness:** server no longer `process.exit`s when MongoDB is unreachable (retries every 5s);
  `/api/health` reports DB status; API returns a clear 503 while the DB is down.

## Run locally
```
cd server && cp .env.example .env   # set MONGO_URI
npm install && npm run dev

cd client && cp .env.example .env
npm install && npm run dev
```

## Environment
`server/.env`: `MONGO_URI`, `PORT`, `CLIENT_URL`, optional `GEMINI_API_KEY`
`client/.env`: `VITE_API_BASE_URL`

## Deploy notes
- Set `CLIENT_URL` on the server to your deployed frontend origin (CORS).
- Atlas: Network Access must allow your host (e.g. `0.0.0.0/0`) and the cluster must be running.

## Structure
```
client/src/{components,pages,services}, constants.js, index.css
server/{config,controllers,middleware/workspace.js,models,routes}
```
