import { MARQUEE_ITEMS } from '../lib/data'

export default function MarqueeStrip() {
  const doubled = [...MARQUEE_ITEMS, ...MARQUEE_ITEMS]
  return (
    <div className="overflow-hidden whitespace-nowrap py-3" style={{ background: 'var(--gold)' }} aria-hidden="true">
      <div className="inline-flex animate-marquee">
        {doubled.map((item, i) => (
          <span key={i} className="flex items-center gap-4 px-8"
            style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', fontWeight: 600, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--black)' }}>
            {item}
            <span style={{ opacity: 0.35 }}>✦</span>
          </span>
        ))}
      </div>
    </div>
  )
}
