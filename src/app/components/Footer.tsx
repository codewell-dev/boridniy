"use client"
import Link from 'next/link'
import { CONTACT } from '../lib/data'

const NAV = [
  { label: 'Послуги та ціни', href: '/#services' },
  { label: 'Магазин', href: '/products' },
  { label: 'Про нас', href: '/#about' },
  { label: 'Контакти', href: '/#contact' },
]

export default function Footer() {
  return (
    <footer style={{ background: 'var(--dark)', borderTop: '1px solid rgba(255,255,255,0.06)', padding: '64px 0 32px' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <div
                className="w-9 h-9 flex items-center justify-center font-bold text-lg"
                style={{ background: 'var(--gold)', color: 'var(--black)', fontFamily: 'var(--font-display)' }}
              >Б</div>
              <div
                style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, letterSpacing: '0.04em' }}
              >
                Борід<span style={{ color: 'var(--gold)' }}>ний</span>
              </div>
            </div>
            <p style={{ fontSize: '0.85rem', color: 'var(--gray)', lineHeight: 1.75, maxWidth: 260 }}>
              Преміум барбершоп у Києві. Стрижки, догляд за бородою та косметика для справжніх чоловіків. Відчинено 24/7.
            </p>
          </div>

          {/* Nav */}
          <div>
            <div
              style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 20 }}
            >Навігація</div>
            <ul className="flex flex-col gap-3">
              {NAV.map(n => (
                <li key={n.label}>
                  <Link
                    href={n.href}
                    style={{ fontSize: '0.85rem', color: 'var(--gray)', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray)')}
                  >{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <div
              style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', letterSpacing: '0.25em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 20 }}
            >Контакти</div>
            <ul className="flex flex-col gap-3">
              {[
                { label: CONTACT.phoneFormatted, href: `tel:${CONTACT.phone}` },
                { label: CONTACT.address },
                { label: `Відчинено ${CONTACT.hours}`, gold: true },
              ].map((item, i) => (
                <li key={i} style={{ fontSize: '0.85rem', color: item.gold ? 'var(--gold)' : 'var(--gray)' }}>
                  {item.href
                    ? <a href={item.href} style={{ color: 'var(--gray)', transition: 'color 0.2s' }}
                        onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
                        onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray)')}
                      >{item.label}</a>
                    : item.label}
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom */}
        <div
          className="flex flex-col sm:flex-row justify-between items-center gap-4 pt-8"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}
        >
          <p style={{ fontSize: '0.78rem', color: 'var(--gray2)' }}>
            © {new Date().getFullYear()} Борідний Барбершоп. Всі права захищено.
          </p>
          <p style={{ fontSize: '0.78rem', color: 'var(--gray2)' }}>
            Оболонський просп., 40 · Київ ·{' '}
            <a href="tel:+380738258528" style={{ color: 'var(--gold)' }}>+380738258528</a>
          </p>
        </div>
      </div>
    </footer>
  )
}
