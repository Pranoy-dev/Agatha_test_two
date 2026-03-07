import { auth } from '@clerk/nextjs/server'
import { ensureProfile } from '@/lib/supabase/profile'

/**
 * Server component: when the user is signed in, ensures their row exists in public.profiles.
 * Renders nothing. Place inside ClerkProvider.
 */
export async function SyncClerkProfile() {
  const { userId } = await auth()
  if (userId) await ensureProfile(userId)
  return null
}
