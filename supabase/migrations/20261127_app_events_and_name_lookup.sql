-- 2026-11-27 — two additions, both additive (nothing existing changes).
--
-- 1. app_events: which features people actually use (Kyle: "I want to be able to
--    see what features they are using on the app"). One row per tap on a feature.
--    Anonymous: device_id is a random id the app makes on first launch. No name, no
--    email, no ingredients. The app can WRITE rows; only the dashboard / service role
--    can READ them (no select policy), so one user can't read another's activity.
--
-- 2. products.source_url: where a food found by NAME got its ingredient list (the
--    maker's page, usually), so the app can say "from purina.com".

create table if not exists public.app_events (
  id          bigint generated always as identity primary key,
  at          timestamptz not null default now(),
  device_id   text not null check (char_length(device_id) between 8 and 64),
  event       text not null check (char_length(event) between 1 and 64),
  detail      text check (detail is null or char_length(detail) <= 200),
  app_version text check (app_version is null or char_length(app_version) <= 20),
  platform    text check (platform is null or char_length(platform) <= 12),
  is_dev      boolean not null default false
);

alter table public.app_events enable row level security;

drop policy if exists "validated event insert" on public.app_events;
create policy "validated event insert" on public.app_events
  for insert to anon, authenticated
  with check (true);

create index if not exists app_events_at_idx on public.app_events (at desc);
create index if not exists app_events_event_at_idx on public.app_events (event, at desc);

alter table public.products
  add column if not exists source_url text
  check (source_url is null or char_length(source_url) <= 500);
