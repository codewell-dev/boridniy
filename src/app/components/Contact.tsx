'use client'
import { CONTACT } from '../lib/data'
import { useUI } from '../lib/store/UIContext'

export default function Contact() {
  const { setCheckoutOpen } = useUI()
  const items = [
    { icon: '📍', label: 'Адреса', value: CONTACT.address, href: undefined },
    { icon: '📞', label: 'Телефон', value: CONTACT.phoneFormatted, href: `tel:${CONTACT.phone}` },
    { icon: '🕐', label: 'Графік роботи', value: `Щодня — ${CONTACT.hours}`, href: undefined },
  ]
  return (
    <section id="contact" className="py-24" style={{ background: 'var(--black)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <p className="section-label mb-5">Знайти нас</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3.4rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 36 }}>
              Ми на <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>Оболоні</em>
            </h2>
            <address style={{ fontStyle: 'normal' }}>
              {items.map(item => (
                <div key={item.label} className="flex items-start gap-4 py-5"
                  style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
                  <div className="w-11 h-11 flex items-center justify-center flex-shrink-0 text-xl"
                    style={{ background: 'rgba(201,168,76,0.08)', border: '1px solid rgba(201,168,76,0.18)', color: 'var(--gold)' }}>
                    {item.icon}
                  </div>
                  <div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 4 }}>
                      {item.label}
                    </div>
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.15rem', fontWeight: 600 }}>
                      {item.href ? <a href={item.href} className="hover:text-yellow-400 transition-colors">{item.value}</a> : item.value}
                    </div>
                  </div>
                </div>
              ))}
            </address>
            <div className="mt-8">
              <button onClick={() => setCheckoutOpen(true)} className="btn btn-gold" style={{ padding: '14px 28px' }}>
                Записатися онлайн
              </button>
            </div>
          </div>

          <div className="overflow-hidden" style={{ border: '1px solid rgba(255,255,255,0.07)' }}>
            <iframe
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2537.5!2d30.4974!3d50.5195!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x40d4d0a3de1e1a1b%3A0xa1a1a1a1a1a1a1a1!2z0J7QsdC-0LvQvtC90YHRjNC60LjQuSDQv9GA0L7RgdC_LiA0MCwg0JrQuNGX0LI!5e0!3m2!1suk!2sua!4v1699999999999!5m2!1suk!2sua"
              width="100%" height="420"
              style={{ border: 'none', filter: 'grayscale(1) invert(1) brightness(0.82) contrast(0.9) hue-rotate(175deg)' }}
              loading="lazy" title="Карта — Борідний"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </div>
    </section>
  )
}
