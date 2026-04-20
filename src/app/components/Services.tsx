import { SERVICES } from '../lib/data'

export default function Services() {
  return (
    <section id="services" className="py-24" style={{ background: 'var(--dark)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <p className="section-label justify-center mb-4">Наші послуги</p>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem,5vw,3.8rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
            Все для <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>ідеального</em> вигляду
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-0.5">
          {SERVICES.map((s, i) => (
            <div key={i} className="service-card p-10 cursor-default">
              <span className="text-4xl block mb-5">{s.icon}</span>
              <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.1rem', fontWeight: 600, letterSpacing: '0.05em', textTransform: 'uppercase', marginBottom: 8 }}>
                {s.name}
              </h3>
              <p style={{ fontSize: '0.84rem', color: 'var(--gray)', lineHeight: 1.65, marginBottom: 20 }}>{s.desc}</p>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, color: 'var(--gold)' }}>
                {s.price} <span style={{ fontSize: '1rem', fontFamily: 'var(--font-body)', color: 'var(--gray)', fontWeight: 400 }}>грн</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
