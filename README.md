# Mini URL Shortener — Full Stack Developer Assignment

## Project Overview
This is a mini URL shortener app. Users can paste an original URL, create a short link, and then use the short link to redirect to the original URL. Each redirect increments a click counter stored in PostgreSQL database.

## Tech Stack
- Frontend: React + Vite + Tailwind CSS
- Backend: Node.js + Express
- Database: PostgreSQL (Neon)

## Why this Stack
- React + Vite: fast frontend development and a clean dev experience.
- Tailwind CSS: quick, consistent styling without writing lots of custom CSS.
- Express: simple routing for a small REST API.
- PostgreSQL (Neon): reliable relational storage with a managed cloud database.

## Setup
1. Install Node.js (LTS).
2. Clone the repo.
3. Create environment variables for the backend and frontend (examples below).
4. Start the backend, then the frontend.

## Environment Variables

### Backend (`server/.env`)
Create a `server/.env` file:
```bash
DATABASE_URL="YOUR_NEON_DATABASE_URL"
PORT=5000
# Used to generate short URLs returned by POST /shorten
BASE_URL="http://localhost:5000"
```

### Frontend (`client/.env`)
Create a `client/.env` file:
```bash
VITE_API_BASE_URL="http://localhost:5000"
```

## How to Run

### Run Backend
In one terminal:
```bash
cd server
npm install
npm run start
```

For automatic reload during development:
```bash
cd server
npm install
npm run server
```

### Run Frontend
In another terminal:
```bash
cd client
npm install
npm run dev
```

## API Routes

### `POST /shorten`
Shortens a valid URL.

Request body:
```json
{
  "originalUrl": "https://example.com"
}
```

Success (201):
```json
{
  "shortUrl": "http://localhost:5000/AbC123",
  "data": { "...": "Row from urls table" }
}
```

Errors:
- `400 Bad Request`:
  - `{ "error": "URL is required" }`
  - `{ "error": "Invalid URL format" }`
  - `{ "error": "URL must start with http:// or https://" }`

### `GET /:shortCode`
Redirects to the stored original URL and increments click count.

Behavior:
- `302` redirect to the original URL
- `400` invalid `shortCode`
- `404` short link not found

## What's Working
- URL shortening via `POST /shorten`
- URL validation using `new URL()` + trimming input
- Proper error handling with status codes
- Redirects via `GET /:shortCode`
- Click tracking (increments `clicks` column)
- Frontend UI:
  - input + shorten button
  - loading indicator
  - error messages
  - generated short URL section with a copy button
  - recent 5 shortened URLs persisted in `localStorage`

## Known Limitations
- Only `http://` and `https://` URLs are accepted.
- Short codes are fixed length (generated with `nanoid(6)`).
- No deduplication: shortening the same URL repeatedly creates new short links.
- No rate limiting / abuse protection.
- Recent URLs are stored only in the browser (per-device).

## What I Would Do With Another 4 Hours
- Add a small "click count" display in the UI (by adding a simple API endpoint).
- Add stricter URL normalization (optional) to reduce duplicates due to formatting differences.
- Add debounce + clearer inline validation messages on the frontend.
- Add basic automated tests for route handlers and frontend fetch logic.
- Improve CORS configuration to allow only the real frontend origin in production.

## Deployment (Render)

### Backend (Render)
1. Create a Render “Web Service” for Node.
2. Set `Build Command`: `npm install`
3. Set `Start Command`: `npm run start`
4. Set environment variables:
   - `DATABASE_URL`
   - `PORT` (optional)
   - `BASE_URL` (must be your Render backend URL, including protocol)

### Frontend (Render Static Site)
1. Deploy the `client/` folder as a Render Static Site.
2. Set `VITE_API_BASE_URL` to your deployed backend URL.
3. Build command: `npm install && npm run build`
4. Publish directory: `dist`

## Live Demo

Frontend:
https://url-shortener-frontend-ewwo.onrender.com

Backend:
https://url-shortener-app-9mek.onrender.com 