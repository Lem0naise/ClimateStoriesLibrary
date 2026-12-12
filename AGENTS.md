# AGENTS.md

Guidance for AI coding agents working in this repository.

## Repository layout

- `nextjs/climatestorieslibrary/` — the Next.js application (the only source of app code).
- `migrations/` — database migrations (currently empty).
- `.git/` and root-level config files live at the repo root; run git commands from here.

Almost all work happens inside `nextjs/climatestorieslibrary/`.

## Stack

- **Next.js 15.3.8** (App Router, Turbopack dev) + **React 18** + **TypeScript** (strict).
- **Tailwind CSS v4** via `@tailwindcss/postcss`.
- **Supabase** as the backend (Postgres + auth + storage), accessed with `@supabase/supabase-js` and `@supabase/auth-helpers-nextjs`.
- Components are predominantly **client components** (`"use client"` at the top) that fetch data in `useEffect` hooks.

## Commands (run from `nextjs/climatestorieslibrary/`)

```bash
npm run dev     # start dev server (next dev --turbopack)
npm run build   # production build
npm run lint    # run the linter (next lint)
```

## Configuration

- Path alias `@/*` maps to `./src/*` (see `tsconfig.json`).
- Environment variables are read from `.env.local` (`.env*` files are git-ignored and must not be committed). Required vars:
  - `NEXT_PUBLIC_SUPABASE_URL`
  - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
- Env access goes through `process.env.NEXT_PUBLIC_SUPABASE_URL` / `_ANON_KEY` in `src/utils/useSupabase.ts`.

## Code conventions

- Do not add comments unless asked.
- Follow existing style: single quotes, no semicolons, 2-space indent.
- Colocate routes in `src/app/`; shared/exported components go in `src/components/`; data-access and shared types live in `src/utils/useSupabase.ts`.

### Data layer (`src/utils/useSupabase.ts`)

This file is the central hub for all Supabase access. It defines the shared domain types (`Story`, `Tag`, `Submission`, `BlogPost`, `TeachingResource`, etc.), a single `supabase` client, and all fetch/CRUD helpers. When adding data access, prefer adding helpers here rather than scattering Supabase calls across pages/components.

### Supabase schema notes (important tables)

- `stories` (with `story_tags` join table to `tags`; tags are nested via `.select('*, story_tags(tags(*))')`).
- `submissions`, `blog_posts`, `blog_images`, `teaching_resources`, `organisations`.
- `admin` table gates admin access (checked via `isUserAdmin(user)`).

### Routing / pages

- Public pages: home (`/`), `stories/[slug]`, `news` + `news/[slug]`, `teaching`, `connect`, `aboutus`, `share`, `privacy-policy`.
- Auth: `login`; `admin` requires login + admin check.
- API routes: `api/geocode`, `api/resources/download/[id]`.
- Story/news "slugs" are not stored in the DB — they are derived from titles at runtime with `generateSlug()`. Do not assume a `slug` column exists.

## Workflow

- Match existing patterns when adding pages, components, or helpers.
- After making changes, run `npm run lint` (and `npm run build` if feasible) from `nextjs/climatestorieslibrary/` to verify.
- Do not commit unless the user explicitly asks.
