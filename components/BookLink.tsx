'use client'
import Link from 'next/link'
import { useBookingEnabled } from '@/context/BookingStatusContext'
import { KYAN_WHATSAPP_URL } from '@/lib/booking-paused'

type BookLinkProps = Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  href?: string
}

// "Book Now" / "Sign up" CTA. Goes to the given on-site route while online
// booking is enabled; points to Kyan's WhatsApp while booking is paused.
export default function BookLink({ href = '/booking', children, ...rest }: BookLinkProps) {
  const enabled = useBookingEnabled()
  if (!enabled) {
    return (
      <a {...rest} href={KYAN_WHATSAPP_URL} target="_blank" rel="noopener">
        {children}
      </a>
    )
  }
  return <Link {...rest} href={href}>{children}</Link>
}
