# Data Mutations

## CRITICAL RULES: Server Actions + `/data` Helpers

**ALL data mutations in this app MUST follow this two-layer pattern:**

1. A helper function in `src/data/` wraps the Drizzle ORM call
2. A Server Action in a colocated `actions.ts` file calls that helper

Do NOT mutate data via:
- Route handlers (`src/app/api/`)
- Client-side `fetch`/`axios` calls
- Directly calling Drizzle ORM inside a component or Server Action
- Any pattern that bypasses the `/data` helper layer

There are NO exceptions to these rules.

## The Only Correct Pattern

### Step 1 — `/data` helper function

Write a mutation helper in `src/data/` that performs the database write via Drizzle ORM.

```ts
// src/data/workouts.ts
import { db } from "@/db";
import { workouts } from "@/db/schema";
import { auth } from "@clerk/nextjs/server";

export async function createWorkout(date: Date) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const [workout] = await db
    .insert(workouts)
    .values({ userId, date })
    .returning();

  return workout;
}
```

### Step 2 — `actions.ts` Server Action

Create a colocated `actions.ts` file next to the route that needs the mutation. Define a Server Action that validates its inputs with Zod, then calls the `/data` helper.

```ts
// src/app/workouts/actions.ts
"use server";

import { z } from "zod";
import { createWorkout } from "@/data/workouts";

const createWorkoutSchema = z.object({
  date: z.coerce.date(),
});

export async function createWorkoutAction(params: { date: Date }) {
  const { date } = createWorkoutSchema.parse(params);
  return createWorkout(date);
}
```

### Step 3 — Call from a Client Component

```tsx
// src/app/workouts/NewWorkoutButton.tsx
"use client";

import { createWorkoutAction } from "./actions";

export function NewWorkoutButton() {
  async function handleClick() {
    await createWorkoutAction({ date: new Date() });
  }

  return <button onClick={handleClick}>New Workout</button>;
}
```

## Server Action Rules

### File location

- Server Actions MUST live in a file named `actions.ts`
- `actions.ts` MUST be colocated with the route that uses it (e.g. `src/app/workouts/actions.ts`)
- The file MUST have `"use server"` at the top

### Typed parameters — no `FormData`

- Every Server Action MUST have explicitly typed parameters
- Parameters MUST be plain typed objects or primitives — **never `FormData`**
- Use `z.coerce` where appropriate to handle type coercion (e.g. strings → dates/numbers)

```ts
// ✅ Correct
export async function updateWorkoutAction(params: { id: string; date: Date }) { ... }

// ❌ Wrong — FormData is banned
export async function updateWorkoutAction(formData: FormData) { ... }
```

### No redirects inside Server Actions

- **Never call `redirect()` inside a Server Action**
- After a Server Action resolves, perform any navigation client-side using the Next.js router

```ts
// ✅ Correct — redirect happens in the client component
"use client";
import { useRouter } from "next/navigation";
import { createWorkoutAction } from "./actions";

export function NewWorkoutForm() {
  const router = useRouter();

  async function handleSubmit() {
    const workout = await createWorkoutAction({ date: new Date() });
    router.push(`/dashboard?date=${workout.date}`);
  }
}

// ❌ Wrong — redirect() must not be called inside a Server Action
export async function createWorkoutAction(params: { date: Date }) {
  const workout = await createWorkout(params);
  redirect(`/dashboard?date=${workout.date}`); // banned
}
```

### Zod validation — mandatory

- Every Server Action MUST validate its arguments with a Zod schema before doing anything else
- Call `.parse()` (throws on invalid input) rather than `.safeParse()` unless you need to handle errors gracefully and return them to the caller
- Define the schema in the same file, above the action

```ts
const updateWorkoutSchema = z.object({
  id: z.string().uuid(),
  date: z.coerce.date(),
});

export async function updateWorkoutAction(params: { id: string; date: Date }) {
  const { id, date } = updateWorkoutSchema.parse(params);
  return updateWorkout(id, date);
}
```

## `/data` Helper Rules

- **Always use Drizzle ORM** — never write raw SQL
- **Every mutation helper MUST be scoped to the authenticated user** — call `auth()` and read `userId` at the top of every helper
- **Never trust a `userId` passed as a parameter** — always derive it from `auth()` on the server
- If `userId` is null/undefined, throw immediately — never proceed with the mutation
- Mutation helpers live alongside query helpers in the same `src/data/` file (e.g. both `getWorkouts` and `createWorkout` go in `src/data/workouts.ts`)

## Data Isolation — CRITICAL

A logged-in user must **only ever be able to mutate their own data**. This means:

- Every `/data` mutation helper must call `auth()` and read `userId`
- Every `INSERT`/`UPDATE`/`DELETE` must include the `userId` in the `where` clause or `values`
- Never trust IDs or ownership information passed in from the client — always re-derive and re-verify from `auth()` on the server

Failing to enforce this allows one user to modify or delete another user's data. This is a critical security requirement.

## Stack Reference

| Concern | Tool |
|---|---|
| Database writes | Drizzle ORM (in `src/data/` helpers) |
| Server Actions | `"use server"` in colocated `actions.ts` |
| Input validation | Zod (mandatory in every Server Action) |
| Auth | Clerk `auth()` (mandatory in every `/data` helper) |
