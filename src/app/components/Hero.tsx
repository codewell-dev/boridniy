'use client'
import { useEffect, useRef } from 'react'
import { useUI } from '../lib/store/UIContext'

export default function Hero() {
  const bgRef = useRef<HTMLDivElement>(null)
  const { setCheckoutOpen } = useUI()

  useEffect(() => {
    const onMove = (e: MouseEvent) => {
      if (!bgRef.current) return
      const x = (e.clientX / window.innerWidth - 0.5) * 10
      const y = (e.clientY / window.innerHeight - 0.5) * 6
      bgRef.current.style.transform = `translate(${x}px, ${y}px) scale(1.05)`
    }
    window.addEventListener('mousemove', onMove, { passive: true })
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  return (
    <section id="hero" className="relative min-h-screen flex items-center overflow-hidden" style={{ background: 'var(--black)' }}>
      {/* BG */}
      <div ref={bgRef}
        className="absolute inset-0 transition-transform duration-700 ease-out"
        style={{
          backgroundImage: "url('https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1800&q=85')",
          backgroundSize: 'cover', backgroundPosition: 'center',
          filter: 'brightness(0.32) saturate(0.65)',
          transform: 'scale(1.05)',
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0" style={{ background: 'linear-gradient(135deg, rgba(8,8,8,0.92) 0%, rgba(8,8,8,0.55) 55%, rgba(8,8,8,0.32) 100%)' }} />

      {/* Content */}
      <div className="relative z-10 max-w-3xl px-6 animate-fade-up"
        style={{ marginLeft: 'clamp(24px, 8vw, 140px)', paddingTop: '120px', paddingBottom: '80px' }}>
        <p className="animate-fade-up flex items-center gap-3 mb-6"
          style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', letterSpacing: '0.32em', textTransform: 'uppercase', color: 'var(--gold)' }}>
          <span style={{ display: 'block', width: 40, height: 1, background: 'var(--gold)' }} />
          Оболонь · Київ · 24/7
        </p>

        <h1 className="animate-fade-up delay-100"
          style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(3rem,7vw,6rem)', fontWeight: 700, lineHeight: 1.0, letterSpacing: '-0.02em', marginBottom: '24px' }}>
          Стиль починається<br />
          з <em style={{ fontStyle: 'italic', color: 'var(--gold)', display: 'block' }}>правильної стрижки</em>
        </h1>

        <p className="animate-fade-up delay-200"
          style={{ fontSize: '1rem', color: 'rgba(255,255,255,0.55)', fontWeight: 300, lineHeight: 1.75, maxWidth: 480, marginBottom: '40px' }}>
          Преміум барбершоп на Оболонському проспекті. Досвідчені майстри, найкраща косметика, атмосфера справжньої чоловічої перукарні.
        </p>

        <div className="animate-fade-up delay-300 flex gap-3 flex-wrap">
          <button onClick={() => setCheckoutOpen(true)} className="btn btn-gold" style={{ padding: '16px 32px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M17 12h-5v5h5v-5zM16 1v2H8V1H6v2H5c-1.11 0-1.99.9-1.99 2L3 19c0 1.1.89 2 2 2h14c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2h-1V1h-2zm3 18H5V8h14v11z"/></svg>
            Записатися
          </button>
          <a href="tel:+380738258528" className="btn btn-outline" style={{ padding: '16px 32px' }}>
            <svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor"><path d="M6.62 10.79c1.44 2.83 3.76 5.14 6.59 6.59l2.2-2.2c.27-.27.67-.36 1.02-.24 1.12.37 2.33.57 3.57.57.55 0 1 .45 1 1V20c0 .55-.45 1-1 1-9.39 0-17-7.61-17-17 0-.55.45-1 1-1h3.5c.55 0 1 .45 1 1 0 1.25.2 2.45.57 3.57.11.35.03.74-.25 1.02l-2.2 2.2z"/></svg>
            Зателефонувати
          </a>
        </div>
      </div>

      {/* Stats strip */}
      <div className="absolute bottom-0 left-0 right-0 z-10 grid grid-cols-3 divide-x"
        style={{ background: 'rgba(8,8,8,0.72)', backdropFilter: 'blur(8px)', borderTop: '1px solid rgba(255,255,255,0.06)', divideColor: 'rgba(255,255,255,0.06)' }}>
        {[['99%','Задоволених клієнтів'], ['5+', 'Років досвіду'], ['24/7','Без вихідних']].map(([v, l]) => (
          <div key={l} className="text-center py-5 px-4">
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold)', lineHeight: 1 }}>{v}</div>
            <div style={{ fontFamily: 'var(--font-heading)', fontSize: '9px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.35)', marginTop: '4px' }}>{l}</div>
          </div>
        ))}
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-20 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 opacity-30">
        <div style={{ width: 1, height: 48, background: 'linear-gradient(to bottom, var(--gold), transparent)' }} />
        <span style={{ fontFamily: 'var(--font-heading)', fontSize: '9px', letterSpacing: '0.3em', textTransform: 'uppercase', color: 'var(--white)', writingMode: 'vertical-rl' }}>Scroll</span>
      </div>
    </section>
  )
}
