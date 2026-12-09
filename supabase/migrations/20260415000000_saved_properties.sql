-- COMPARISON SCAFFOLD — not a file to paste in without review.
-- Your coding agent writes supabase/migrations/20260415000000_saved_properties.sql.
-- You compare their SQL to this shape, then keep their file only if it matches the rules.
-- Adds ONLY the shortlist. Does not create or alter the listings table.
-- If docs/saved-properties/feature-brief.md names a different EXISTING listings table,
-- point property_id at that table. Do not CREATE it in this file.

create table if not exists public.saved_properties (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  property_id uuid not null references public.properties (id) on delete cascade,
  created_at timestamptz not null default now(),
  constraint saved_properties_user_property_unique unique (user_id, property_id)
);

create index if not exists saved_properties_user_id_idx
  on public.saved_properties (user_id);

alter table public.saved_properties enable row level security;

drop policy if exists saved_properties_select_own on public.saved_properties;
create policy saved_properties_select_own
  on public.saved_properties
  for select
  to authenticated
  using (user_id = auth.uid());

drop policy if exists saved_properties_insert_own on public.saved_properties;
create policy saved_properties_insert_own
  on public.saved_properties
  for insert
  to authenticated
  with check (user_id = auth.uid());

drop policy if exists saved_properties_update_own on public.saved_properties;
create policy saved_properties_update_own
  on public.saved_properties
  for update
  to authenticated
  using (user_id = auth.uid())
  with check (user_id = auth.uid());

drop policy if exists saved_properties_delete_own on public.saved_properties;
create policy saved_properties_delete_own
  on public.saved_properties
  for delete
  to authenticated
  using (user_id = auth.uid());

revoke all on table public.saved_properties from anon;
grant select, insert, update, delete on table public.saved_properties to authenticated;

comment on table public.saved_properties is
  'Private per-investor shortlist. Each signed-in user can read and change only their own rows.';
