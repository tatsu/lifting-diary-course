# Authentication

## Overview

This app uses **Clerk** for all authentication. Do not implement custom auth, sessions, JWTs, or any other auth mechanism — Clerk handles everything.

## Packages

| Package | Purpose |
|---|---|
| `@clerk/nextjs` | Client components, providers, UI components |
| `@clerk/nextjs/server` | Server-side auth helpers (`auth()`, `currentUser()`) |

## Provider Setup

`ClerkProvider` must wrap the entire app. It lives in `src/app/layout.tsx` and should not be moved or duplicated.

```tsx
import { ClerkProvider } from "@clerk/nextjs";

export default function RootLayout({ children }) {
  return (
    <html>
      <body>
        <ClerkProvider>
          {children}
        </ClerkProvider>
      </body>
    </html>
  );
}
```

## Middleware

`src/middleware.ts` uses `clerkMiddleware()` to run Clerk on every request. Do not replace or remove this.

```ts
import { clerkMiddleware } from '@clerk/nextjs/server'

export default clerkMiddleware()

export const config = {
  matcher: [
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    '/(api|trpc)(.*)',
  ],
}
```

## Protecting Routes

Use `clerkMiddleware` with `auth().protect()` inside the middleware to guard routes, or call `auth().protect()` inside a Server Component or data helper. Do not roll your own redirect logic.

```ts
// src/middleware.ts — protect all routes except public ones
import { clerkMiddleware, createRouteMatcher } from '@clerk/nextjs/server'

const isPublicRoute = createRouteMatcher(['/sign-in(.*)', '/sign-up(.*)'])

export default clerkMiddleware(async (auth, request) => {
  if (!isPublicRoute(request)) {
    await auth.protect()
  }
})
```

## Getting the Current User (Server)

Always use `auth()` from `@clerk/nextjs/server` in Server Components and `/data` helpers. Never pass `userId` as a prop or URL parameter — always derive it on the server.

```ts
import { auth } from "@clerk/nextjs/server";

export async function getWorkouts() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  // use userId to scope the query
}
```

See `/docs/data-fetching.md` for the full pattern on how this integrates with database queries.

## UI Components

Use Clerk's built-in components for all auth-related UI. Do not build custom sign-in/sign-up forms.

| Component | Usage |
|---|---|
| `<SignInButton mode="modal">` | Triggers the sign-in flow in a modal |
| `<SignUpButton mode="modal">` | Triggers the sign-up flow in a modal |
| `<UserButton />` | Avatar + dropdown for the signed-in user |
| `<Show when="signed-in">` | Conditionally renders children for signed-in users |
| `<Show when="signed-out">` | Conditionally renders children for signed-out users |

```tsx
import { SignInButton, SignUpButton, Show, UserButton } from "@clerk/nextjs";

<Show when="signed-out">
  <SignInButton mode="modal"><button>Sign In</button></SignInButton>
  <SignUpButton mode="modal"><button>Sign Up</button></SignUpButton>
</Show>
<Show when="signed-in">
  <UserButton />
</Show>
```

## Rules Summary

- **Never** implement custom auth of any kind
- **Never** trust a `userId` from client input — always call `auth()` on the server
- **Never** access user data without first verifying `userId` from `auth()`
- **Always** throw or redirect immediately if `userId` is null
- **Always** use Clerk UI components for sign-in, sign-up, and user account UI
