# Referral Dashboard App

Simple referral dashboard built with React and Vite.

## Features
- Referral list with search, sort and pagination
- Referral details view
- Simple auth using JWT stored in cookies

## Quick start

Requirements: Node.js 16+ and npm (or pnpm/yarn).

Install and run in development:

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
```

Preview production build:

```bash
npm run preview
```
## Test Credentails

Email:    admin@example.com
Password: admin123


## Environment
- API base URLs and secrets should be provided via environment variables. Create a `.env` file in the project root for local overrides (this file is ignored by git).

## Project structure (key files)
- `src/main.jsx` — app entry
- `src/App.jsx` — routes and protected route wrapper
- `src/pages/*` — page views (Dashboard, Login, ReferralDetails, NotFound)
- `src/components/*` — shared components (Navbar, etc.)
- `src/assets` — static assets

## Notes and troubleshooting
- The app expects a JWT cookie named `jwt_token` for protected routes.
- If you see JSX parse errors, ensure your editor/bundler recognizes `.jsx` files (Vite does by default).
- If referral details show "Referral not found", check the API response shape; the frontend looks for a referral object matching the route `id`.

If you'd like, I can add development helpers (linting, tests) or CI config next.
