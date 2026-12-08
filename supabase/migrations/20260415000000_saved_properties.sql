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

-- ============================================================
-- COMPARISON SCAFFOLD for docs/saved-properties/data-model.md
-- The agent drafts this. You fill the review and apply lines yourself.
-- ============================================================
-- # Saved properties data model
--
-- ## Migration file
-- - Path: supabase/migrations/20260415000000_saved_properties.sql
-- - Creates: public.saved_properties, unique (user_id, property_id), index on user_id, RLS, four policies
-- - Does not create: properties, property_listings, pgvector, an embedding column, or match_properties
--
-- ## Columns (later steps must keep these names)
-- | Column | Type | Rule |
-- | id | uuid | primary key, default gen_random_uuid() |
-- | user_id | uuid | not null, references auth.users(id) on delete cascade, compared to auth.uid() |
-- | property_id | uuid | not null, references the EXISTING listings table on delete cascade |
-- | created_at | timestamptz | not null, default now() |
--
-- ## Foreign key target
-- - Listings table used: public.properties (replace with the existing name from the feature brief if different)
-- - Why this name: (one sentence from the brief or from the older migration you read)
-- - This migration does not CREATE that table: yes
--
-- ## Policies (plain language)
-- | Policy | Action | Who | Rule |
-- | saved_properties_select_own | SELECT | authenticated | USING user_id = auth.uid() |
-- | saved_properties_insert_own | INSERT | authenticated | WITH CHECK user_id = auth.uid() |
-- | saved_properties_update_own | UPDATE | authenticated | USING and WITH CHECK user_id = auth.uid() |
-- | saved_properties_delete_own | DELETE | authenticated | USING user_id = auth.uid() |
-- | (none) | any | anon | no policy; privileges revoked |
--
-- ## Second-pass review (you write this, not the agent)
-- - Reviewed SQL before apply: yes
-- - Reviewer: <your name>
-- - Date: <today>
-- - Problems sent back to the agent: none, or a short list
--
-- ## Apply status
-- - Existing Supabase project label only (no URL with a key, no password): <project name>
-- - Applied / Not applied yet:
-- - New Supabase project created: no
--
-- ## Risks
-- - A hidden Save button is not isolation. These policies are.
-- - The service role bypasses RLS. That key is not in this repo.