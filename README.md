# preview-project

Preview-project is a small Next.js app (app-router) for managing simple income/expense entries.

## Prerequisites

- Node.js 18+ (recommended)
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

## Electron Gadget

This project includes a small Electron "gadget" wrapper that opens the app in a frameless, always-on-top window.

### Development

Start the Next.js dev server and then run the Electron gadget (or use the combined helper):

```bash
pnpm dev
pnpm run electron:gadget
```

Or run the combined script which starts Next and waits for it before launching Electron:

```bash
pnpm run dev:gadget
```

### Production (static export)

```bash
pnpm build
npx next export   # produces the `out/` folder
pnpm run electron:gadget
```

### Testing gadget resize (Windows)

After launching the gadget, try dragging the window edges/corners to resize the window. On Windows we intentionally disable full transparency in the Electron main process to allow native resizing; if resizing still doesn't work I can add CSS-based resize handles or an IPC resize helper.

- The Electron entry is `electron/main.js` and the project `package.json` is configured with `type: "module"` so the main/preload files use ESM.
- The gadget loads `http://localhost:3000` in development. If your dev server runs on a different port, update `electron/main.js`.
- To create distributable apps, consider adding `electron-builder` or `electron-forge`.
