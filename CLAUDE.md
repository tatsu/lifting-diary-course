# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## IMPORTANT: Docs-First Policy

Before generating any code, Claude Code MUST first check the `/docs` directory for relevant documentation files and follow the guidance found there. The `/docs` directory contains project-specific instructions, patterns, and constraints that take precedence over general conventions:

- /docs/ui.md
- /docs/data-fetching.md
- /docs/auth.md
- /docs/data-mutations.md

## Commands

```bash
npm run dev      # Start development server at http://localhost:3000
npm run build    # Build for production
npm run lint     # Run ESLint
```

No test runner is configured yet.

## Stack

- **Next.js 16** with App Router (`src/app/`)
- **React 19**
- **TypeScript**
- **Tailwind CSS v4** (via `@tailwindcss/postcss`)
- **Roboto** font (sans) via `next/font/google`

## Structure

This is a lifting diary app in early development. Key directories:

- `src/app/` — Next.js App Router pages and layouts. Entry point: `src/app/page.tsx`; root layout: `src/app/layout.tsx`
- `src/components/` — shared UI components (shadcn/ui wrappers and custom components)
- `src/data/` — data fetching helpers
- `src/db/` — Drizzle ORM schema and database client
- `src/lib/` — utility functions
- `src/middleware.ts` — Clerk authentication middleware
