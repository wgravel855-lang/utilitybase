-- UtilityBase Supabase schema
-- Run this in the Supabase SQL editor. Then create an admin user under
-- Authentication → Users (email + password) to sign in at /admin.

-- Tool metadata overrides (edited from the admin dashboard)
create table if not exists public.tools (
  slug text primary key,
  seo_title text not null default '',
  seo_description text not null default '',
  popularity_score integer not null default 50,
  featured boolean not null default false,
  sponsored boolean not null default false,
  updated_at timestamptz not null default now()
);

-- Visitor feedback (Helpful / Not helpful / Report an issue / contact forms)
create table if not exists public.feedback (
  id bigint generated always as identity primary key,
  tool_slug text,
  value text not null,
  note text,
  created_at timestamptz not null default now()
);

-- Sponsored listings with start/end windows
create table if not exists public.sponsored_listings (
  id bigint generated always as identity primary key,
  sponsor_name text not null,
  tool_slug text,
  url text not null default '',
  placements text[] not null default '{category}',
  starts_at date not null,
  ends_at date not null,
  created_at timestamptz not null default now()
);

-- Row Level Security
alter table public.tools enable row level security;
alter table public.feedback enable row level security;
alter table public.sponsored_listings enable row level security;

-- Anyone may read tool overrides and active sponsorships (public site data)
create policy "tools are publicly readable" on public.tools
  for select using (true);
create policy "sponsored listings are publicly readable" on public.sponsored_listings
  for select using (true);

-- Anyone may submit feedback, but only authenticated admins may read it
create policy "anyone can insert feedback" on public.feedback
  for insert with check (true);
create policy "admins can read feedback" on public.feedback
  for select using (auth.role() = 'authenticated');

-- Only authenticated admins may write
create policy "admins can upsert tools" on public.tools
  for insert with check (auth.role() = 'authenticated');
create policy "admins can update tools" on public.tools
  for update using (auth.role() = 'authenticated');
create policy "admins can insert sponsored" on public.sponsored_listings
  for insert with check (auth.role() = 'authenticated');
create policy "admins can update sponsored" on public.sponsored_listings
  for update using (auth.role() = 'authenticated');
create policy "admins can delete sponsored" on public.sponsored_listings
  for delete using (auth.role() = 'authenticated');
