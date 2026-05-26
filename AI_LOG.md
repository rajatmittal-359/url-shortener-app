---

# AI Usage Log

## Entry 1
Tool: ChatGPT
Asked: How can I validate an incoming URL in Express using `new URL()`?
Got: Use `new URL(trimmedInput)` inside a try/catch, then check `protocol` is `http:` or `https:`.
What I did: Implemented `validateOriginalUrl()` in `server/index.js` and return `400` with a clear error message.

## Entry 2
Tool: Cursor AI
Asked: How do I avoid hardcoding `localhost` when returning the generated short URL from the backend?
Got: Use a `BASE_URL` environment variable and strip trailing slashes.
What I did: Added `BASE_URL` support in `server/index.js` and build `shortUrl` using `${BASE_URL}/${shortCode}`.

## Entry 3
Tool: ChatGPT
Asked: What status codes should I use for invalid short codes vs missing short links?
Got: Return `400` for invalid input, `404` when the short code is not found, and `500` for unexpected server errors.
What I did: Added `isValidShortCode()` and updated the `GET /:shortCode` handler accordingly.

## Entry 4
Tool: Cursor AI
Asked: How can I implement a copy button in React (with a safe fallback)?
Got: Prefer `navigator.clipboard.writeText`, then fallback to a hidden textarea + `document.execCommand('copy')`.
What I did: Added `copyToClipboard()` in `client/src/App.jsx` and wired it to the copy buttons.

## Entry 5
Tool: ChatGPT
Asked: Can you suggest a beginner-friendly Tailwind layout for a centered card UI with a dark mode feel?
Got: Use `max-w-*` container, rounded borders, and `dark:` classes for theme styling.
What I did: Replaced the placeholder UI with the full single-page layout (header, input, result, recent list) in `client/src/App.jsx`.

## Entry 6
Tool: Cursor AI
Asked: How do I store the most recent 5 shortened URLs in `localStorage` and render them?
Got: Keep an array in localStorage, dedupe entries, and slice to a fixed length (like 5).
What I did: Implemented `RECENT_KEY`, `addToRecent()`, and a “Recent URLs” section that renders the saved list.

## Entry 7
Tool: ChatGPT
Asked: How should I handle loading state and error state in a React `fetch()` form submit?
Got: Use an `isLoading` flag, clear previous error before the request, and read the error message from the JSON response when `res.ok` is false.
What I did: Updated the shorten submit handler in `client/src/App.jsx` to manage loading, success, and error flows.

## Entry 8
Tool: Cursor AI
Asked: What should a take-home assignment README include to look complete?
Got: Include overview, tech stack + rationale, setup steps, environment variables, API routes, what’s working, limitations, and next steps.
What I did: Replaced the old README with a complete one matching the requested sections in the prompt.

## Entry 9
Tool: ChatGPT
Asked: What deployment notes are helpful for Render (backend) and Vercel (frontend) for this kind of app?
Got: Set correct environment variables (`DATABASE_URL`, `BASE_URL`, `VITE_API_BASE_URL`) and describe build/start commands.
What I did: Added a short “Deployment (Render + Vercel)” section to `README.md`.

## Entry 10
Tool: ChatGPT
Asked: How should I configure environment variables properly for deployed frontend/backend communication on Render?
Got: Use `BASE_URL` on the backend and `VITE_API_BASE_URL` on the frontend, both pointing to deployed services.
What I did: Configured Render environment variables and verified deployed frontend/backend integration.

## Entry 11
Tool: ChatGPT
Asked: What final cleanup steps improve a take-home assignment before submission?
Got: Remove template boilerplate, add `.env.example` files, update README with live links, and verify deployment flows.
What I did: Cleaned unused template files, added example environment configs, updated deployment documentation, and verified deployed production flow.