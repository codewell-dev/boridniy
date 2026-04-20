export default function FloatingCallBtn() {
  return (
    <a
      href="tel:+380738258528"
      className="fixed bottom-7 right-7 z-40 flex items-center overflow-hidden"
      style={{ borderRadius: 50, boxShadow: '0 8px 32px rgba(0,0,0,0.5)' }}
      aria-label="Зателефонувати нам"
    >
      <div
        className="pulse-ring relative flex items-center justify-center flex-shrink-0"
        style={{ width: 56, height: 56, background: 'var(--gold)' }}
      >
        <svg width="22" height="22" viewBox="0 0 24 24" fill="#080808">
          <path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z" />
        </svg>
      </div>
      <div
        className="hidden sm:flex items-center h-14 px-5"
        style={{
          background: 'var(--gold)',
          borderLeft: '1px solid rgba(0,0,0,0.12)',
          fontFamily: 'var(--font-heading)',
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: '0.08em',
          textTransform: 'uppercase',
          color: 'var(--black)',
          whiteSpace: 'nowrap',
        }}
      >
        Дзвонити зараз
      </div>
    </a>
  )
}
