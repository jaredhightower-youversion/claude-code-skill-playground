# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
bun run dev       # Start development server
bun run build     # Production build + type check (vite build && tsc --noEmit)
bun run preview   # Preview production build
bun run start     # Run built server (.output/server/index.mjs)
```

No lint or test commands are configured.

## Architecture

This is a **TanStack Start** full-stack React app (file-based routing, SSR via Nitro, Tailwind CSS v4, Zod).

### Routing

Routes live in [src/routes/](src/routes/) and follow TanStack Router file conventions:

- `__root.tsx` — root layout (shell, global nav, `<HeadContent>`, `<Scripts>`)
- `index.tsx` — home page
- `posts/`, `users/` — nested route directories
- `api/` — server-side API route handlers
- `_pathlessLayout/` — layout group (shared layout without affecting URL)
- `routeTree.gen.ts` — **auto-generated** by TanStack Router; do not edit manually

Each route file exports a `Route` created with `createFileRoute(path)`. The router is configured in [src/router.tsx](src/router.tsx) via `getRouter()`.

### Data Fetching

Loaders run on the server via `Route.loader`. Utilities for fetching posts/users are in [src/utils/](src/utils/). Middleware (logging) is in `src/utils/loggingMiddleware.tsx`.

### API Routes

Files under `src/routes/api/` export HTTP handlers using TanStack Start's server function conventions. Example: `src/routes/api/users.ts`, `src/routes/api/users.$userId.ts`.

### Styling

Tailwind CSS v4 is configured via the `@tailwindcss/vite` plugin — no `tailwind.config.js` needed. Global styles are in [src/styles/app.css](src/styles/app.css).

### Path Alias

`~` maps to `src/` (configured in tsconfig and vite).
