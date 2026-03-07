import { createClient } from '@/lib/supabase/server'
import { NextResponse } from 'next/server'

export async function GET() {
  try {
    const supabase = await createClient()
    const { error } = await supabase.auth.getSession()
    if (error) {
      return NextResponse.json(
        { ok: false, error: error.message },
        { status: 502 }
      )
    }
    return NextResponse.json({ ok: true })
  } catch (err) {
    const message = err instanceof Error ? err.message : 'Unknown error'
    return NextResponse.json(
      { ok: false, error: message },
      { status: 500 }
    )
  }
}
