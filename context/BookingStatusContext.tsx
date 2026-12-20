'use client'
import { createContext, useContext } from 'react'

// Site-wide "booking paused" flag. Read once on the server in the root layout
// (from admin_settings.booking_enabled) and handed to client components here.
const BookingStatusContext = createContext<boolean>(false)

export function BookingStatusProvider({ enabled, children }: { enabled: boolean; children: React.ReactNode }) {
  return <BookingStatusContext.Provider value={enabled}>{children}</BookingStatusContext.Provider>
}

export function useBookingEnabled(): boolean {
  return useContext(BookingStatusContext)
}
