import type { Metadata } from 'next'
import BookingPausedCard from '@/components/BookingPausedCard'
import { isBookingEnabled } from '@/lib/booking-status'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Book an Appointment',
  robots: { index: false, follow: false },
}

export default async function BookingLayout({ children }: { children: React.ReactNode }) {
  // Booking paused mode: show the WhatsApp holding card instead of the form.
  if (!(await isBookingEnabled())) return <BookingPausedCard />
  return <>{children}</>
}
