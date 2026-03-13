# LeetRoast

## Stack

- Next.js 16 (App Router, Turbopack)
- React 19, TypeScript
- Tailwind CSS v4 (`@theme inline` in globals.css)
- Biome for linting/formatting (tabs, double quotes)
- Shiki (Vesper theme) for syntax highlighting
- base-ui for headless interactive primitives

## Project Structure

- `src/app/` — Pages (Server Components by default)
- `src/components/` — Reusable UI components
- `src/app/globals.css` — Design tokens via `@theme inline`

## Patterns

- **Composition over props**: Complex components use dot notation (e.g., `NavBar.Root`, `NavBar.Logo`, `NavBar.Link`)
- **Simple components keep props**: Badge, Button, Toggle, SectionTitle, ScoreRing
- **No comments in code**
- **No arbitrary Tailwind values**: Define tokens in `@theme inline`, use native spacing scale
- **`"use client"` only when needed**: Hooks, browser APIs, interactivity
- **Server Components for Shiki**: `CodeBlock.Code` is async, rendered server-side

## Commands

- `npm run dev` — Dev server with Turbopack
- `npm run build` — Production build
- `npm run lint` — Biome check
- `npm run lint:fix` — Biome auto-fix
- `npm run format` — Biome format

## Commits

Use conventional commits: `feat:`, `fix:`, `refactor:`, `chore:`, `docs:`
