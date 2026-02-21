# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server at localhost:3000
npm run build    # Production build
npm run start    # Start production server
npm run lint     # Run ESLint
```

## Architecture

This is a **Next.js 16 App Router** project using React 19, TypeScript (strict mode), and **Tailwind CSS v4**.

### Tailwind CSS v4

This project uses Tailwind v4, which differs from v3:
- No `tailwind.config.js` — configuration is done via CSS using `@theme` in `app/globals.css`
- Imported via `@import "tailwindcss"` in `globals.css` (not `@tailwind` directives)
- Uses `@tailwindcss/postcss` plugin instead of `tailwindcss` directly in PostCSS
- To explicitly add scan sources, use `@source "../some-path"` in `globals.css`
- Route group directories with parentheses like `(auth)` may not be auto-detected — add `@source` if classes go missing

### Routing Structure

| Path | Pattern |
|------|---------|
| `/` | `app/page.tsx` |
| `/register`, `/login`, `/forgot-password` | `app/(auth)/[route]/page.tsx` — route group, no URL prefix |
| `/blog`, `/blog/first`, `/blog/second` | `app/blog/` |
| `/products`, `/products/[productId]` | dynamic segment |
| `/products/[productId]/reviews/[reviewId]` | nested dynamic segments |
| `/docs/[[...slug]]` | optional catch-all |

- `app/_lib/` — private folder (underscore prefix), not exposed as a route
- `app/(auth)/layout.tsx` — shared layout for auth pages with active-link nav; uses `"use client"` for `usePathname`
- `app/(auth)/styles.css` — scoped CSS for the auth layout

### Path Aliases

`@/*` maps to the project root (e.g., `@/app/...`, `@/app/_lib/...`).
