import { NextResponse } from 'next/server'
import { createClient } from '@supabase/supabase-js'
import { BOOKING_PAUSED_MESSAGE } from '@/lib/booking-paused'

// Server-only: reads the site-wide booking switch from admin_settings.
// Fails closed — if the row is missing or the read errors, booking is treated as paused.
export async function isBookingEnabled(): Promise<boolean> {
  try {
    const supabaseAdmin = createClient(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.SUPABASE_SERVICE_ROLE_KEY!,
      { global: { fetch: (url, options) => fetch(url, { ...options, cache: 'no-store' }) } }
    )
    const { data } = await supabaseAdmin
      .from('admin_settings')
      .select('value')
      .eq('key', 'booking_enabled')
      .single()
    return data?.value === 'true'
  } catch {
    return false
  }
}

// Standard 503 for booking / registration API routes while booking is paused.
export function bookingPausedResponse() {
  return NextResponse.json(
    { error: BOOKING_PAUSED_MESSAGE, bookingPaused: true },
    { status: 503, headers: { 'Retry-After': '86400' } }
  )
}
