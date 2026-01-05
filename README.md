# preview-project

Preview-project is a small Next.js app (app-router) for managing simple income/expense entries.

## Prerequisites

- Node.js 18+ (recommended)
- pnpm (preferred) or npm/yarn

## Install

```bash
pnpm install
```

## Development

Start the dev server:

```bash
pnpm dev
```

Open http://localhost:3000 in your browser.

## Build

```bash
pnpm build
pnpm start
```

## Scripts

- `dev` — run development server
- `build` — production build
- `start` — start production server
- `lint` — run ESLint

## Persistence

Transactions are persisted in browser `localStorage` under the key `preview_project_transactions`.

If you clear browser storage or open the app in a different browser/profile, previously saved transactions will not be available.

## Notes

- Local environment files like `.env.local` are ignored by `.gitignore`.
- If you want CI or deployment instructions, I can add a `vercel.json` or GitHub Actions workflow.
