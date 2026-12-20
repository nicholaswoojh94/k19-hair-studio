import Link from 'next/link'
import Image from 'next/image'
import { KYAN_WHATSAPP_URL, KYAN_WHATSAPP_DISPLAY } from '@/lib/booking-paused'

// Branded holding card shown on /booking, /register and /login while
// admin_settings.booking_enabled is false. Server component — no client JS.
export default function BookingPausedCard() {
  return (
    <main
      className="booking-paused relative flex min-h-screen items-center justify-center overflow-hidden px-5 pb-16 pt-32"
      style={{ background: '#1C1C1C' }}
    >
      <style>{`
        .booking-paused-glow {
          background:
            radial-gradient(60% 45% at 50% 0%, rgba(201,169,110,0.16) 0%, rgba(201,169,110,0) 70%),
            radial-gradient(40% 35% at 85% 90%, rgba(212,165,160,0.08) 0%, rgba(212,165,160,0) 70%),
            radial-gradient(45% 40% at 10% 80%, rgba(201,169,110,0.06) 0%, rgba(201,169,110,0) 70%);
        }
        .booking-paused-card {
          opacity: 0;
          transform: translateY(16px);
          animation: bpIn 0.7s cubic-bezier(0.22, 1.2, 0.36, 1) 0.05s forwards;
        }
        @keyframes bpIn { to { opacity: 1; transform: translateY(0); } }
        .bp-cta {
          transition: transform 0.35s cubic-bezier(0.22, 1.2, 0.36, 1), opacity 0.2s ease;
        }
        .bp-cta:hover { transform: translateY(-2px); }
        .bp-cta:active { transform: translateY(0); opacity: 0.88; }
        .bp-cta:focus-visible { outline: 2px solid #C9A96E; outline-offset: 3px; }
        .bp-home { transition: opacity 0.2s ease; opacity: 0.55; }
        .bp-home:hover { opacity: 0.9; }
        .bp-home:active { opacity: 0.7; }
        .bp-home:focus-visible { outline: 2px solid #C9A96E; outline-offset: 3px; border-radius: 2px; }
        @media (prefers-reduced-motion: reduce) {
          .booking-paused-card { animation: none; opacity: 1; transform: none; }
        }
      `}</style>

      {/* Atmosphere: layered radial glows + grain */}
      <div aria-hidden className="booking-paused-glow pointer-events-none absolute inset-0" />
      <svg aria-hidden className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06] mix-blend-overlay">
        <filter id="bp-grain">
          <feTurbulence type="fractalNoise" baseFrequency="0.85" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#bp-grain)" />
      </svg>

      <section
        aria-labelledby="booking-paused-title"
        className="booking-paused-card relative z-10 w-full max-w-[440px] rounded-lg px-8 py-10 text-center sm:px-10"
        style={{
          background: '#242424',
          border: '1px solid rgba(201,169,110,0.2)',
          boxShadow:
            '0 1px 0 rgba(250,250,248,0.04) inset, 0 24px 48px -24px rgba(0,0,0,0.6), 0 12px 40px -12px rgba(201,169,110,0.12)',
        }}
      >
        <Link href="/" aria-label="K19 Hair Studio home" className="inline-block">
          <Image
            src="/brand_assets/K19_logo_white_transparent.png"
            alt="K19 Hair Studio"
            width={300}
            height={120}
            priority
            style={{ height: 120, width: 'auto', margin: '0 auto' }}
          />
        </Link>

        <div className="mx-auto my-8 h-px w-full" style={{ background: 'rgba(201,169,110,0.14)' }} />

        <p
          className="mb-3 uppercase"
          style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: '0.68rem', letterSpacing: '0.16em', color: '#C9A96E', fontWeight: 500,
          }}
        >
          Coming soon
        </p>

        <h1
          id="booking-paused-title"
          style={{
            fontFamily: 'var(--font-lora), Lora, Georgia, serif',
            fontStyle: 'italic', fontWeight: 400,
            fontSize: 'clamp(1.75rem, 6vw, 2.125rem)', lineHeight: 1.15,
            letterSpacing: '-0.03em', color: '#FAFAF8', margin: 0,
          }}
        >
          Online booking opens soon
        </h1>

        <p
          className="mx-auto mt-4 max-w-[34ch]"
          style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: '0.9rem', lineHeight: 1.7, fontWeight: 300, color: 'rgba(250,250,248,0.7)',
          }}
        >
          In the meantime, book your appointment with Kyan directly on WhatsApp.
        </p>

        <a
          href={KYAN_WHATSAPP_URL}
          target="_blank"
          rel="noopener"
          className="btn-gold bp-cta mt-8 w-full gap-2.5"
          style={{ height: 52 }}
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
          </svg>
          Book on WhatsApp
        </a>

        <p
          className="mt-4"
          style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: '0.75rem', letterSpacing: '0.04em', color: 'rgba(250,250,248,0.45)',
          }}
        >
          {KYAN_WHATSAPP_DISPLAY}
        </p>

        <Link
          href="/"
          className="bp-home mt-8 inline-block"
          style={{
            fontFamily: 'var(--font-poppins), Poppins, sans-serif',
            fontSize: '0.75rem', letterSpacing: '0.06em', color: '#FAFAF8', textDecoration: 'none',
          }}
        >
          ← Back to home
        </Link>
      </section>
    </main>
  )
}
