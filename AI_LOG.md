# AI Usage Log

## Entry 1
Tool: ChatGPT

Prompt:
"What is a clean way to validate URLs in a Node.js Express backend for a simple URL shortener project? I only want to allow http and https links."

Response Summary:
Suggested using the native `URL` constructor with protocol checks instead of a large regex.

What I Did:
Used the approach as reference and implemented URL validation and error handling in the backend flow.

---

## Entry 2
Tool: ChatGPT

Prompt:
"How can I avoid hardcoding localhost URLs while deploying a React + Express full stack app on Render?"

Response Summary:
Suggested using environment variables for configurable frontend and backend URLs.

What I Did:
Added `BASE_URL` and `VITE_API_BASE_URL` support for local and deployed environments.

---

## Entry 3
Tool: ChatGPT

Prompt:
"What is a simple way to handle loading and error states during async form submission in React?"

Response Summary:
Suggested using loading state during async requests and showing backend error messages in the UI.

What I Did:
Implemented loading and error handling during frontend form submission.

---

## Entry 4
Tool: ChatGPT

Prompt:
"Suggest a simple approach for storing and showing the last few shortened URLs in React using localStorage."

Response Summary:
Suggested syncing React state with localStorage and limiting stored items.

What I Did:
Built the recent URLs feature with localStorage persistence and recent-item limiting.

---

## Entry 5
Tool: ChatGPT

Prompt:
"What is a safe modern way to implement a copy-to-clipboard button in React with fallback support?"

Response Summary:
Suggested using `navigator.clipboard` with a fallback approach for older browsers.

What I Did:
Implemented copy-to-clipboard support with temporary success feedback in the UI.

---

## Entry 6
Tool: ChatGPT

Prompt:
"What environment variables should I configure while deploying a React frontend and Express backend separately on Render?"

Response Summary:
Suggested separating frontend/backend configuration using environment variables for deployment.

What I Did:
Configured deployment environment variables and verified deployed frontend/backend communication.