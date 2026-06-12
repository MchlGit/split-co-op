-- Split Co-op Phase 1 schema
-- Run this in the Supabase SQL Editor after creating your project.

-- Profiles table (extends auth.users)
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  display_name text not null,
  email text not null unique,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Profiles are viewable by authenticated users"
  on public.profiles for select
  to authenticated
  using (true);

create policy "Users can insert their own profile"
  on public.profiles for insert
  to authenticated
  with check (auth.uid() = id);

-- Listings table
create table if not exists public.listings (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references public.profiles (id) on delete cascade,
  title text not null,
  description text not null,
  created_at timestamptz not null default now()
);

create index if not exists listings_created_at_idx on public.listings (created_at desc);
create index if not exists listings_user_id_idx on public.listings (user_id);

alter table public.listings enable row level security;

create policy "Listings are viewable by authenticated users"
  on public.listings for select
  to authenticated
  using (true);

create policy "Users can create their own listings"
  on public.listings for insert
  to authenticated
  with check (auth.uid() = user_id);

-- View that joins listings with poster display name
create or replace view public.listings_with_poster
with (security_invoker = true) as
select
  l.id,
  l.user_id,
  l.title,
  l.description,
  l.created_at,
  p.display_name as poster_name
from public.listings l
join public.profiles p on p.id = l.user_id;

grant select on public.listings_with_poster to authenticated;
