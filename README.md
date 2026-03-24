# FamTies Next Exact — placement guide

This archive contains the rewritten Next.js App Router files that preserve your original FamTies design while switching authentication to Clerk.

## Replace these files in your Next.js project

- `proxy.ts` → project root
- `app/layout.tsx`
- `app/globals.css`
- `app/page.tsx`
- `app/about/page.tsx`
- `app/contact/page.tsx`
- `app/create-tree/page.tsx`
- `app/dashboard/page.tsx`
- `app/privacy-policy/page.tsx`
- `app/terms/page.tsx`
- `app/view-tree/page.tsx`
- `app/login/page.tsx`
- `app/signup/page.tsx`
- `app/sign-in/[[...sign-in]]/page.tsx`
- `app/sign-up/[[...sign-up]]/page.tsx`
- `app/components/Navbar.tsx`
- `app/components/Footer.tsx`

## Assets to copy

- `public/assets/favicon.ico`
- `public/assets/logo.png`

## How to use

1. Copy the files into your Next.js project.
2. Keep your existing `package.json`, `tsconfig.json`, `next.config.ts`, and lockfile.
3. Make sure `@clerk/nextjs` is installed.
4. Run the dev server.

## Notes

- The visual structure follows your original pages.
- The login and signup buttons now open Clerk authentication.
- `dashboard` and `create-tree` are protected.
- `view-tree` stays public as the demo page.
