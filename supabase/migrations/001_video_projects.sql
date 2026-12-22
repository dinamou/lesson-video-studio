create table if not exists public.video_projects (
  id uuid primary key default gen_random_uuid(),
  external_id text unique not null,
  title text not null,
  topic text,
  format text not null default '9:16' check (format in ('9:16','1:1','16:9')),
  scenes jsonb not null default '[]'::jsonb,
  source text not null default 'fham-english',
  status text not null default 'draft',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists video_projects_source_idx on public.video_projects(source);
alter table public.video_projects enable row level security;
-- Writes are performed server-side using the Supabase service role key.
-- Add owner-scoped SELECT policies when connecting the FHAM user identity model.
