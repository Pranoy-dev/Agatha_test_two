import { createClient } from '@/lib/supabase/server'

export type ProfileRow = {
  id: string
  clerk_user_id: string
  display_name: string | null
  avatar_url: string | null
  created_at: string
  updated_at: string
}

/**
 * Ensures a profile row exists for the given Clerk user id.
 * Upserts so it's safe to call on every request.
 */
export async function ensureProfile(
  clerkUserId: string,
  opts?: { displayName?: string | null; avatarUrl?: string | null }
): Promise<ProfileRow | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('profiles')
    .upsert(
      {
        clerk_user_id: clerkUserId,
        display_name: opts?.displayName ?? null,
        avatar_url: opts?.avatarUrl ?? null,
        updated_at: new Date().toISOString(),
      },
      { onConflict: 'clerk_user_id' }
    )
    .select('*')
    .single()

  if (error) return null
  return data as ProfileRow
}

/**
 * Fetches the profile for the given Clerk user id.
 */
export async function getProfileByClerkId(
  clerkUserId: string
): Promise<ProfileRow | null> {
  const supabase = await createClient()
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('clerk_user_id', clerkUserId)
    .single()

  if (error || !data) return null
  return data as ProfileRow
}
