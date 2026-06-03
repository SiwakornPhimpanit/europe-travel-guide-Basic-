create table if not exists public.attractions (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  country text not null,
  city text not null,
  category text not null,
  description text not null,
  image_url text not null,
  latitude double precision not null,
  longitude double precision not null,
  created_at timestamptz not null default now()
);

alter table public.attractions enable row level security;

create policy "Allow public read attractions"
on public.attractions for select
to anon
using (true);

create policy "Allow public insert attractions"
on public.attractions for insert
to anon
with check (true);

create policy "Allow public delete attractions"
on public.attractions for delete
to anon
using (true);
