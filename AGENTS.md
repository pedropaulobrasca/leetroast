# LeetRoast

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19, TypeScript
- Tailwind CSS v4 (`@theme inline` in globals.css)
- Biome for linting/formatting (tabs, double quotes)
- Shiki (Vesper theme) for syntax highlighting
- base-ui for headless interactive primitives
- tRPC v11 + TanStack React Query v5 (API layer)
- Drizzle ORM + PostgreSQL (database)
- Zod v4 (validation)

## Project Structure

- `src/app/` — Pages (Server Components by default)
- `src/components/` — Reusable UI components
- `src/app/globals.css` — Design tokens via `@theme inline`
- `src/trpc/` — tRPC setup (init, client, server, routers)
- `src/trpc/routers/` — tRPC routers (one per domain)
- `src/app/api/trpc/[...trpc]/` — tRPC route handler
- `src/db/` — Drizzle schema and DB client

## Versions

Always use the latest stable versions of packages, tools, and Docker images. Use context7 MCP to check documentation when in doubt.

## Patterns

- **Composition over props**: Complex components use dot notation (e.g., `NavBar.Root`, `NavBar.Logo`, `NavBar.Link`)
- **Simple components keep props**: Badge, Button, Toggle, SectionTitle, ScoreRing
- **No comments in code**
- **No arbitrary Tailwind values**: Define tokens in `@theme inline`, use native spacing scale
- **`"use client"` only when needed**: Hooks, browser APIs, interactivity
- **Server Components for Shiki**: `CodeBlock.Code` is async, rendered server-side

## tRPC Patterns

- **All API logic goes in tRPC routers** — no server actions, no standalone API routes
- **One router per domain** in `src/trpc/routers/` (e.g., `submission.ts`), merged in `_app.ts`
- **Server Components** use the server caller (`src/trpc/server.ts`) to call procedures directly
- **Client Components** use hooks from `src/trpc/client.tsx` (e.g., `trpc.submission.submit.useMutation()`)
- **Wrap pages with `<HydrateClient>`** when prefetching data for client components
- **Validate all inputs with Zod v4** — import from `zod/v4`
- **Context provides `db`** — access Drizzle via `ctx.db` in procedures, never import `db` directly in routers

## Commands

- `npm run dev` — Dev server with Turbopack
- `npm run build` — Production build
- `npm run lint` — Biome check
- `npm run lint:fix` — Biome auto-fix
- `npm run format` — Biome format

## Specs

Specification files in `specs/` must be written in **pt-BR** (Brazilian Portuguese).

## Screenshots

When the user asks to see the latest screenshot, the path is:
`/mnt/c/Users/Peter/Pictures/Screenshots/`
Use `ls -t` to find the most recent file.

## Commits

Use conventional commits: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`
