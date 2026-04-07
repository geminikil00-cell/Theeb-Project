# Supabase Edge Functions (TypeScript)

This rebuild includes three Edge Functions:

- bootstrap-superuser
- admin-create-user
- admin-delete-subscriber

## Deploy

1. Ensure Supabase CLI is authenticated.
2. Set project secrets:
   - SUPABASE_URL
   - SUPABASE_SERVICE_ROLE_KEY
   - SUPERUSER_EMAIL (optional)
   - SUPERUSER_PASSWORD (optional)
3. Deploy functions:

```bash
supabase functions deploy bootstrap-superuser
supabase functions deploy admin-create-user
supabase functions deploy admin-delete-subscriber
```

## Schema

Run [supabase/schema.sql](../schema.sql) in Supabase SQL editor before using the app.
