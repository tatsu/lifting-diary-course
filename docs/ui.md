# UI Guidelines & Coding Standards

## Component Standards

**Only shadcn/ui components may be used for UI in this project.**

- Do NOT create custom components. If a UI element is needed, find the appropriate shadcn/ui component.
- Do NOT write bespoke JSX structures for things shadcn/ui already provides (buttons, inputs, cards, dialogs, tables, etc.).
- If a shadcn/ui component is not yet installed, add it with:

```bash
npx shadcn@latest add <component>
```

- All shadcn/ui components live in `src/components/ui/`. Do not modify these files — they are generated and may be overwritten.
- Compose pages and features using only these primitives. The only custom code that should exist is application logic (data fetching, state, handlers), not UI structure.

## Typography

Font: **Roboto** (Google Fonts)

Load via `next/font/google` in `src/app/layout.tsx`:

```tsx
import { Roboto } from "next/font/google"

const roboto = Roboto({
  variable: "--font-roboto",
  subsets: ["latin"],
  weight: ["400", "500", "700"],
})
```

Apply via `className={roboto.variable}` on `<html>` or `<body>`. Reference as `font-[family-name:--font-roboto]` in Tailwind or map it to `--font-sans` in `globals.css`.

## Date Formatting

All dates must be formatted using **date-fns**. Do not use `toLocaleDateString`, `Intl.DateTimeFormat`, or any other date formatting approach.

### Required Format

Dates must display with an ordinal day, abbreviated month, and 4-digit year:

```
1st Sep 2025
2nd Aug 2025
3rd Jan 2026
4th Jun 2024
```

### Implementation

Use `format` with the `do` token for ordinal day, `MMM` for abbreviated month, and `yyyy` for year:

```ts
import { format } from "date-fns"

format(date, "do MMM yyyy")
// → "1st Sep 2025"
// → "22nd Mar 2026"
```

Install date-fns if not already present:

```bash
npm install date-fns
```

## Design Tokens

Tokens are CSS custom properties defined in `src/app/globals.css`, mapped into Tailwind via `@theme inline`. Use semantic token names — never raw color values.

### Color Roles

| Token | Usage |
|---|---|
| `background` / `foreground` | Page background and default text |
| `card` / `card-foreground` | Card surfaces |
| `popover` / `popover-foreground` | Dropdowns and popovers |
| `primary` / `primary-foreground` | Primary actions |
| `secondary` / `secondary-foreground` | Secondary actions |
| `muted` / `muted-foreground` | Subtle backgrounds and de-emphasized text |
| `accent` / `accent-foreground` | Hover and active states |
| `destructive` | Errors and destructive actions |
| `border` | Default border color |
| `input` | Input field border color |
| `ring` | Focus ring color |
| `chart-1` … `chart-5` | Data visualization palette (blue spectrum) |
| `sidebar` and variants | Sidebar-specific surface tokens |

### Border Radius

Base radius is `0.625rem`, scaled via CSS calc:

| Token | Value |
|---|---|
| `--radius-sm` | `radius × 0.6` |
| `--radius-md` | `radius × 0.8` |
| `--radius-lg` | `radius` (base) |
| `--radius-xl` | `radius × 1.4` |
| `--radius-2xl` | `radius × 1.8` |
| `--radius-3xl` | `radius × 2.2` |
| `--radius-4xl` | `radius × 2.6` |

## Dark Mode

Dark mode is activated by adding the `.dark` class to an ancestor element. All design tokens have dark-mode overrides in `globals.css`. Always use semantic token classes (e.g. `bg-background`, `text-muted-foreground`) so components respond to dark mode automatically.

## Stack Reference

| Concern | Tool |
|---|---|
| Components | shadcn/ui (style: `base-nova`) |
| Styling | Tailwind CSS v4 |
| Icons | Lucide React |
| Animations | tw-animate-css |
| Dates | date-fns |
| Font | Roboto (Google Fonts) |
| Auth UI | Clerk (`SignInButton`, `SignUpButton`, `UserButton`) |
