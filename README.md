# Step Fitness Rebuild (React + Vite + TypeScript)

This branch rebuilds the application with:

- Frontend: React + Vite + TypeScript
- UI: Tailwind with shadcn-style component structure in src/components/ui
- Data/Auth/Storage: Supabase (tables + auth + storage bucket)
- Server logic: Supabase Edge Functions in TypeScript
- Data fetching: TanStack Query
- Quality: strict TypeScript + ESLint + typecheck/build scripts

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Ensure env is configured in .env:

- VITE_SUPABASE_URL
- VITE_SUPABASE_ANON_KEY
- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- SUPERUSER_EMAIL
- SUPERUSER_PASSWORD

3. Run dev server:

```bash
npm run dev
```

## Quality gates

```bash
npm run lint
npm run typecheck
npm run build
```

## Supabase setup

1. Run SQL in Supabase SQL editor:

- supabase/schema.sql

2. Deploy edge functions:

```bash
supabase functions deploy bootstrap-superuser
supabase functions deploy admin-create-user
supabase functions deploy admin-delete-subscriber
```

3. Set edge function secrets in Supabase:

- SUPABASE_URL
- SUPABASE_SERVICE_ROLE_KEY
- SUPERUSER_EMAIL
- SUPERUSER_PASSWORD

## Superuser account

- Email: superuser@stepfitness.com
- Password: 00pp00pp

The app bootstraps this account through the bootstrap-superuser edge function.
