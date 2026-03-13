# Components

## Design System

- All components follow the terminal/hacker aesthetic from the `.pen` design file
- Font primary: JetBrains Mono (`font-mono`)
- Font secondary: IBM Plex Mono (`font-body`)
- Dark theme only — background `bg-page: #0A0A0A`

## Conventions

- One component per file, named in kebab-case (e.g. `score-ring.tsx`)
- Named exports only, no default exports
- Props defined with an interface, not inline types
- Use Tailwind classes exclusively — no CSS modules, no inline styles (except dynamic colors like syntax highlighting)
- No comments in code
- Prefix interactive text with `$ ` (terminal style) where applicable
- `"use client"` only when component uses hooks or browser APIs

## No Arbitrary Values

Never use Tailwind arbitrary values (`[...]`) when a native class or theme token exists.

**Sizing:** Tailwind v4 has a continuous spacing scale (every multiple of 4px). Always use native classes:
- `max-w-195` not `max-w-[780px]` (780 / 4 = 195)
- `w-15` not `w-[60px]` (60 / 4 = 15)
- `h-80` not `h-[320px]` (320 / 4 = 80)

**Colors:** Define custom colors in `globals.css` `@theme inline` block, then use as classes:
- `text-bg-page` not `text-[#0A0A0A]`
- `bg-diff-removed` not `bg-[#1A0A0A]`
- `text-code-comment` not `text-[#8B8B8B]`

**Font sizes:** Define custom sizes in `@theme inline`, then use as classes:
- `text-code` not `text-[13px]` (defined as `--text-code: 13px`)

If a value truly has no native equivalent or token, add it to `@theme inline` in `globals.css` first.

## Color Tokens (via Tailwind `@theme inline`)

| Token | Usage |
|---|---|
| `text-primary` | Main text (#FAFAFA) |
| `text-secondary` | Descriptions (#6B7280) |
| `text-tertiary` | Captions, muted (#4B5563) |
| `text-muted` | Muted text (#525252) |
| `accent-green` | Primary action, success (#10B981) |
| `accent-red` | Critical, errors (#EF4444) |
| `accent-amber` | Warnings (#F59E0B) |
| `accent-cyan` | Info (#06B6D4) |
| `border-primary` | Borders, dividers (#2A2A2A) |
| `border-focus` | Focus ring (#10B981) |
| `bg-page` | Page background (#0A0A0A) |
| `bg-surface` | Elevated surface (#0F0F0F) |
| `bg-elevated` | Higher surface (#1A1A1A) |
| `bg-input` | Input backgrounds (#111111) |
| `code-syntax` | Code syntax default (#FFC799) |
| `code-comment` | Code comments (#8B8B8B) |
| `diff-removed` | Diff removed bg (#1A0A0A) |
| `diff-added` | Diff added bg (#0A1A0F) |

## Custom Font Sizes

| Token | Size | Usage |
|---|---|---|
| `text-code` | 13px | Code blocks, inline code, nav links |
| `text-ui` | 12px | Small UI elements |

## Component Patterns

- **Variant-based components** (Button, Badge, DiffLine): use a `variant` prop with a `Record<Variant, string>` for Tailwind class mapping
- **Score coloring**: red ≤3, amber ≤6, green >6 — use a shared `getScoreColor()` pattern
- **Section titles**: always use `SectionTitle` component (`// label` format)
- **Window chrome**: macOS-style dots (red, amber, green) for editor/code containers

## Sizing Reference

| Element | Tailwind Class | Pixels |
|---|---|---|
| NavBar height | `h-14` | 56px |
| Code editor max width | `max-w-195` | 780px |
| Leaderboard max width | `max-w-240` | 960px |
| Analysis card max width | `max-w-120` | 480px |
| Code block max width | `max-w-140` | 560px |
| Score ring | `w-45 h-45` | 180px |
| Code input height | `h-80` | 320px |
| Button padding (primary) | `py-2.5 px-6` | 10px 24px |
| Button padding (secondary) | `py-2 px-4` | 8px 16px |
