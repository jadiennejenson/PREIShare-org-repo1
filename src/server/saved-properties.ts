/**
 * src/server/saved-properties.ts
 * Shape to compare against — not a file to paste blindly.
 *
 * Change the server-client import to the helper YOUR repo already exports.
 * Change owner/property column names to match
 * supabase/migrations/20260415000000_saved_properties.sql.
 * Change SavedProperty field names to match src/types/saved-property.ts.
 *
 * Do not create a new Supabase client file.
 * Do not add SQL. Do not use a service-role key.
 * The browser may send a property id. It must never choose the user id.
 */
import { createServerFn } from '@tanstack/react-start'
import type { SavedProperty } from '../types'
import { createServerSupabaseClient } from '../lib/supabase/server'

// MATCH the existing server helper. Examples already in this app:
//   src/lib/supabase/server.ts
//   src/lib/supabase.server.ts
// Never import the browser client here.

export function savedRowBelongsToUser(
  rowUserId: string | null | undefined,
  sessionUserId: string | null | undefined,
): boolean {
  if (typeof rowUserId !== 'string' || rowUserId.length === 0) return false
  if (typeof sessionUserId !== 'string' || sessionUserId.length === 0) return false
  return rowUserId === sessionUserId
}

type SavedPropertyRow = {
  id: string
  user_id: string
  property_id: string
  created_at: string
  listing?: SavedProperty['listing']
}

function toSavedProperty(row: SavedPropertyRow): SavedProperty {
  if (!row.listing) {
    throw new Error('SavedPropertyRow.listing is required but was undefined');
  }
  return {
    id: row.id,
    user_id: row.user_id,
    property_id: row.property_id,
    created_at: row.created_at,
    listing: row.listing,
  }
}

export type ListSavedResult =
  | { ok: true; items: SavedProperty[] }
  | { ok: false; error: string }

export type SavePropertyResult =
  | { ok: true; saved: SavedProperty }
  | { ok: false; error: string }

export type RemoveSavedResult =
  | { ok: true; removed: boolean }
  | { ok: false; error: string }

async function sessionUserId(): Promise<
  { ok: true; userId: string; supabase: ReturnType<typeof createServerSupabaseClient> }
  | { ok: false; error: string }
> {
  const supabase = createServerSupabaseClient()
  const { data, error } = await supabase.auth.getUser()
  if (error || !data.user?.id) {
    return { ok: false, error: 'Sign in required.' }
  }
  return { ok: true, userId: data.user.id, supabase }
}

function propertyIdFromBrowser(input: {
  propertyId?: string
  userId?: string
  user_id?: string
} | undefined): { ok: true; propertyId: string } | { ok: false; error: string } {
  if (input?.userId || input?.user_id) {
    return { ok: false, error: 'Do not send a user id from the browser.' }
  }
  const propertyId = typeof input?.propertyId === 'string' ? input.propertyId.trim() : ''
  if (!propertyId) {
    return { ok: false, error: 'A property id is required.' }
  }
  return { ok: true, propertyId }
}

export const listSavedProperties = createServerFn({ method: 'GET' }).handler(
  async (): Promise<ListSavedResult> => {
    const session = await sessionUserId()
    if (!session.ok) return session

    const { data, error } = await session.supabase
      .from('saved_properties')
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .order('created_at', { ascending: false })

    if (error) return { ok: false, error: 'Could not load your saved properties.' }

    const items = (data ?? [])
      .filter((row: { user_id: string | null | undefined }) => savedRowBelongsToUser(row.user_id, session.userId))
      .map((row: SavedPropertyRow) => toSavedProperty(row))

    return { ok: true, items }
  },
)

export const saveProperty = createServerFn({ method: 'POST' }).handler(
  async (ctx): Promise<SavePropertyResult> => {
    const data = ctx?.data as { propertyId?: string; userId?: string; user_id?: string } | undefined
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionUserId()
    if (!session.ok) return session

    const { data: existing, error: readError } = await session.supabase
      .from('saved_properties')
      .select('id, user_id, property_id, created_at')
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (existing && savedRowBelongsToUser(existing.user_id, session.userId)) {
      return { ok: true, saved: toSavedProperty(existing) }
    }

    const { data: inserted, error: insertError } = await session.supabase
      .from('saved_properties')
      .insert({ user_id: session.userId, property_id: property.propertyId })
      .select('id, user_id, property_id, created_at')
      .single()

    if (insertError) {
      const { data: again } = await session.supabase
        .from('saved_properties')
        .select('id, user_id, property_id, created_at')
        .eq('user_id', session.userId)
        .eq('property_id', property.propertyId)
        .maybeSingle()
      if (again && savedRowBelongsToUser(again.user_id, session.userId)) {
        return { ok: true, saved: toSavedProperty(again) }
      }
      return { ok: false, error: 'Could not save this property.' }
    }

    if (!inserted || !savedRowBelongsToUser(inserted.user_id, session.userId)) {
      return { ok: false, error: 'Could not save this property.' }
    }
    return { ok: true, saved: toSavedProperty(inserted) }
  },
)

export const removeSavedProperty = createServerFn({ method: 'POST' }).handler(
  async (ctx): Promise<RemoveSavedResult> => {
    const data = ctx?.data as { propertyId?: string; userId?: string; user_id?: string } | undefined
    const property = propertyIdFromBrowser(data)
    if (!property.ok) return property

    const session = await sessionUserId()
    if (!session.ok) return session

    const { data: existing, error: readError } = await session.supabase
      .from('saved_properties')
      .select('id, user_id, property_id')
      .eq('user_id', session.userId)
      .eq('property_id', property.propertyId)
      .maybeSingle()

    if (readError) return { ok: false, error: 'Could not check your shortlist.' }
    if (!existing) return { ok: true, removed: false }
    if (!savedRowBelongsToUser(existing.user_id, session.userId)) {
      return { ok: false, error: 'You can only remove your own saved property.' }
    }

    const { error: deleteError } = await session.supabase
      .from('saved_properties')
      .delete()
      .eq('id', existing.id)
      .eq('user_id', session.userId)

    if (deleteError) return { ok: false, error: 'Could not remove this property.' }
    return { ok: true, removed: true }
  },
)