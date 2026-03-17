# Data Fetching

## CRITICAL RULE: Server Components Only

**ALL data fetching in this app MUST be done via React Server Components.**

Do NOT fetch data via:
- Route handlers (`src/app/api/`)
- Client components (`"use client"`)
- `useEffect` + `fetch`
- Any other client-side data fetching pattern

There are NO exceptions to this rule.

## The Only Correct Pattern

1. Write a helper function in the `/data` directory that queries the database using Drizzle ORM
2. Call that helper from a Server Component

### Step 1 — `/data` helper function

```ts
// src/data/workouts.ts
import { db } from "@/db";
import { workouts } from "@/db/schema";
import { eq } from "drizzle-orm";
import { auth } from "@clerk/nextjs/server";

export async function getWorkouts() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  return db.query.workouts.findMany({
    where: eq(workouts.userId, userId),
  });
}
```

### Step 2 — Server Component

```tsx
// src/app/workouts/page.tsx
import { getWorkouts } from "@/data/workouts";

export default async function WorkoutsPage() {
  const workouts = await getWorkouts();

  return <WorkoutList workouts={workouts} />;
}
```

## Database Query Rules

- **Always use Drizzle ORM** — do NOT write raw SQL under any circumstances
- **All queries MUST live in `/data` helper functions** — never query the database directly inside a component
- **Every query MUST be scoped to the authenticated user** — always call `auth()` at the top of every helper and filter by `userId`

## Data Isolation — CRITICAL

A logged-in user must **only ever be able to access their own data**. This means:

- Every `/data` helper must call `auth()` and read `userId`
- Every query must include a `where` clause filtering by `userId`
- Never trust a `userId` passed in as a parameter — always derive it from `auth()` on the server
- If `userId` is null/undefined, throw immediately — never proceed with the query

Failing to enforce this allows one user to read or modify another user's data. This is a critical security requirement.

## What Route Handlers Are For

Route handlers (`src/app/api/`) should only be used for:
- Webhooks from external services (e.g. Clerk, Stripe)
- Endpoints consumed by truly external clients

They are **not** a data layer for this app's own UI.
