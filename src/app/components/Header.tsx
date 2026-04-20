'use client'
import { useEffect, useState } from 'react'
import Link from 'next/link'
import { useCart } from '../lib/store/CartContext'
import { useAuth } from '../lib/store/AuthContext'
import { useUI } from '../lib/store/UIContext'

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const { count } = useCart()
  const { user, logout } = useAuth()
  const { setCartOpen, openAuth, showToast } = useUI()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLogout = () => {
    logout()
    showToast('👋', 'До побачення!', 'Ви вийшли з акаунту')
  }

  const NAV = [
    { label: 'Послуги', href: '/#services' },
    { label: 'Магазин', href: '/products' },
    { label: 'Про нас', href: '/#about' },
    { label: 'Контакти', href: '/#contact' },
  ]

  return (
    <>
      <header
        className="fixed top-0 left-0 right-0 z-50 transition-all duration-300"
        style={{ background: scrolled ? 'rgba(8,8,8,0.96)' : 'transparent', backdropFilter: scrolled ? 'blur(16px)' : 'none', boxShadow: scrolled ? '0 1px 0 rgba(201,168,76,0.12)' : 'none' }}
      >
        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3">
            <div className="w-9 h-9 flex items-center justify-center text-black text-lg font-bold" style={{ background: 'var(--gold)', fontFamily: 'var(--font-display)' }}>Б</div>
            <div>
              <div className="text-white text-xl leading-none" style={{ fontFamily: 'var(--font-display)', fontWeight: 700, letterSpacing: '0.04em' }}>
                Борід<span style={{ color: 'var(--gold)' }}>ний</span>
              </div>
              <div style={{ fontFamily: 'var(--font-heading)', fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--gray)' }}>
                Barbershop · Київ
              </div>
            </div>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden lg:flex items-center gap-8">
            {NAV.map(n => (
              <Link key={n.label} href={n.href}
                className="transition-colors duration-200"
                style={{ fontFamily: 'var(--font-heading)', fontSize: '12px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.65)' }}
                onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                onMouseLeave={e => (e.currentTarget.style.color = 'rgba(255,255,255,0.65)')}
              >
                {n.label}
              </Link>
            ))}
          </nav>

          {/* Actions */}
          <div className="flex items-center gap-3">
            <a href="tel:+380738258528"
              className="hidden lg:flex btn btn-outline-gold"
              style={{ padding: '8px 16px', fontSize: '11px' }}
            >
              Дзвонити
            </a>

            {/* Cart */}
            <button onClick={() => setCartOpen(true)}
              className="relative w-10 h-10 flex items-center justify-center border transition-all duration-200"
              style={{ borderColor: 'rgba(255,255,255,0.15)', color: 'var(--white)' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--gold)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.15)'; (e.currentTarget as HTMLElement).style.color = 'var(--white)' }}
              aria-label="Кошик"
            >
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                <path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/>
              </svg>
              {count > 0 && (
                <span className="absolute -top-2 -right-2 min-w-[18px] h-[18px] flex items-center justify-center text-black text-[10px] font-bold rounded-full px-1"
                  style={{ background: 'var(--gold)', fontFamily: 'var(--font-heading)', lineHeight: 1 }}>
                  {count}
                </span>
              )}
            </button>

            {/* Auth */}
            {user ? (
              <button onClick={handleLogout}
                className="w-9 h-9 rounded-full flex items-center justify-center text-black text-sm font-bold"
                style={{ background: 'var(--gold)', fontFamily: 'var(--font-heading)' }}
                title={`Вийти (${user.email})`}
              >
                {user.name.slice(0, 2).toUpperCase()}
              </button>
            ) : (
              <button onClick={() => openAuth('login')} className="btn btn-gold btn-sm hidden lg:flex">Вхід</button>
            )}

            {/* Mobile burger */}
            <button onClick={() => setMobileOpen(true)}
              className="lg:hidden flex flex-col gap-1.5 p-1.5"
              aria-label="Меню"
            >
              {[0,1,2].map(i => (
                <span key={i} className="block w-6 h-0.5" style={{ background: 'var(--white)' }} />
              ))}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile nav */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 flex flex-col items-center justify-center gap-8 animate-fade-in"
          style={{ background: 'rgba(8,8,8,0.98)', backdropFilter: 'blur(16px)' }}>
          <button onClick={() => setMobileOpen(false)}
            className="absolute top-6 right-6 text-3xl"
            style={{ color: 'var(--gray)', background: 'none', border: 'none', cursor: 'pointer' }}>✕</button>
          {NAV.map(n => (
            <Link key={n.label} href={n.href}
              onClick={() => setMobileOpen(false)}
              className="text-white text-3xl font-bold hover:text-yellow-400 transition-colors"
              style={{ fontFamily: 'var(--font-display)' }}>
              {n.label}
            </Link>
          ))}
          <a href="tel:+380738258528" className="btn btn-gold mt-4">Зателефонувати</a>
        </div>
      )}
    </>
  )
}
