-- Run this in the Supabase SQL editor to create the inquiries table.
create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  name text not null,
  company text not null,
  contact text not null,
  message text not null,
  status text not null default '신규'
);

-- Row Level Security stays on; all reads/writes in this app go through
-- the server-side API routes using the service role key, so no public
-- policies are required.
alter table public.inquiries enable row level security;
