-- Products table cleanup (Kyle, 2026-12-06: "petfooddatabase is terrible. yes delete those goupc
-- or take them off my app.")
--
-- Run by Kyle in the Supabase SQL editor (project "Pet Food Scanner"). Claude's tools are not
-- allowed to delete production data.
--
-- 1. Go-UPC rows (36): its license is use-only, never store. Deleted outright.
-- 2. Open Food Facts / legacy / unknown-origin rows (about 544): never shown to users, but they
--    block a label photo or a maker's-page list from being saved under the same barcode (the app
--    can add rows, not change them). Moved to products_archive, so nothing is lost and
--    scripts/build-rank-pools.mjs can still read them for the kibble comparison pool.
-- Undo for step 2: insert into products select <the products columns> from products_archive;

begin;

-- 1. Go-UPC
delete from public.products where source = 'go-upc';

-- 2. Archive the rest of the non-owned rows
create table if not exists public.products_archive (like public.products including all);
alter table public.products_archive
  add column if not exists archived_at timestamptz default now(),
  add column if not exists archive_reason text;
alter table public.products_archive enable row level security;
drop policy if exists "Allow public read access" on public.products_archive;
create policy "Allow public read access" on public.products_archive for select using (true);

insert into public.products_archive
  select p.*, now(), 'open database / legacy import, taken off the app 2026-12-06'
  from public.products p
  where p.source in ('openfoodfacts', 'legacy_unknown') or p.source is null
  on conflict do nothing;

delete from public.products
  where (source in ('openfoodfacts', 'legacy_unknown') or source is null)
    and barcode in (select barcode from public.products_archive);

commit;

-- Check: should list only smartscan / maker-site / manual
select source, count(*) from public.products group by source;
