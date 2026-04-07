-- Core schema for rebuilt app (React + Supabase + Edge Functions)

create extension if not exists pgcrypto;

create table if not exists public.app_users (
  id uuid primary key references auth.users(id) on delete cascade,
  email text not null unique,
  full_name text,
  role text not null default 'staff' check (role in ('superuser', 'manager', 'staff')),
  created_at timestamptz not null default now(),
  last_login_at timestamptz
);

create table if not exists public.subscribers (
  id uuid primary key default gen_random_uuid(),
  full_name text not null,
  phone text,
  status text not null default 'active' check (status in ('active', 'inactive', 'frozen')),
  avatar_path text,
  created_at timestamptz not null default now()
);

alter table public.app_users enable row level security;
alter table public.subscribers enable row level security;

-- App users: authenticated users can read basic profile rows.
drop policy if exists app_users_read_authenticated on public.app_users;
create policy app_users_read_authenticated on public.app_users
  for select to authenticated using (true);

-- Subscribers: authenticated users can read/write.
drop policy if exists subscribers_read_authenticated on public.subscribers;
create policy subscribers_read_authenticated on public.subscribers
  for select to authenticated using (true);

drop policy if exists subscribers_insert_authenticated on public.subscribers;
create policy subscribers_insert_authenticated on public.subscribers
  for insert to authenticated with check (true);

drop policy if exists subscribers_update_authenticated on public.subscribers;
create policy subscribers_update_authenticated on public.subscribers
  for update to authenticated using (true) with check (true);

drop policy if exists subscribers_delete_authenticated on public.subscribers;
create policy subscribers_delete_authenticated on public.subscribers
  for delete to authenticated using (true);

insert into storage.buckets (id, name, public)
values ('subscriber-assets', 'subscriber-assets', true)
on conflict (id) do nothing;

drop policy if exists subscriber_assets_public_read on storage.objects;
create policy subscriber_assets_public_read on storage.objects
  for select using (bucket_id = 'subscriber-assets');

drop policy if exists subscriber_assets_authenticated_upload on storage.objects;
create policy subscriber_assets_authenticated_upload on storage.objects
  for insert to authenticated with check (bucket_id = 'subscriber-assets');

drop policy if exists subscriber_assets_authenticated_delete on storage.objects;
create policy subscriber_assets_authenticated_delete on storage.objects
  for delete to authenticated using (bucket_id = 'subscriber-assets');
