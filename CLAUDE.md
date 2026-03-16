# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## IMPORTANT: Docs-First Policy

Before generating any code, Claude Code MUST first check the `/docs` directory for relevant documentation files and follow the guidance found there. The `/docs` directory contains project-specific instructions, patterns, and constraints that take precedence over general conventions.

- /docs/ui.md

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
- **Geist** font (sans + mono) via `next/font/google`

## Structure

This is a fresh Next.js scaffold — a lifting diary app in early development. All application code lives under `src/app/`. The entry point is `src/app/page.tsx`; the root layout (fonts, metadata, global CSS) is `src/app/layout.tsx`.
