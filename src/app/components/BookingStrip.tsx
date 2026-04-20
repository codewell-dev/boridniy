'use client'
import { useUI } from '../lib/store/UIContext'

export default function BookingStrip() {
  const { setCheckoutOpen } = useUI()
  return (
    <div
      style={{
        background: 'var(--dark)',
        borderTop: '1px solid rgba(255,255,255,0.05)',
        borderBottom: '1px solid rgba(255,255,255,0.05)',
        padding: '80px 0',
      }}
    >
      <div
        className="max-w-7xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8"
      >
        <h2
          style={{
            fontFamily: 'var(--font-display)',
            fontSize: 'clamp(2rem,4vw,3rem)',
            fontWeight: 700,
            lineHeight: 1.1,
          }}
        >
          Готовий до{' '}
          <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>нового образу?</em>
        </h2>
        <div className="flex gap-3 flex-wrap">
          <button
            onClick={() => setCheckoutOpen(true)}
            className="btn btn-gold"
            style={{ padding: '16px 32px' }}
          >
            Записатися зараз
          </button>
          <a
            href="tel:+380738258528"
            className="btn btn-outline"
            style={{ padding: '16px 32px' }}
          >
            +38 (073) 825-85-28
          </a>
        </div>
      </div>
    </div>
  )
}
