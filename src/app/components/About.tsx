'use client'
import { useUI } from '../lib/store/UIContext'

export default function About() {
  const { setCheckoutOpen } = useUI()
  return (
    <section id="about" className="py-24" style={{ background: 'var(--black)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Images */}
          <div className="grid grid-cols-2 gap-2" style={{ gridTemplateRows: '260px 180px' }}>
            <div className="col-span-2 overflow-hidden relative group">
              <img src="https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=900&q=80"
                alt="Інтер'єр барбершопу Борідний" loading="lazy"
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                style={{ filter: 'saturate(0.65) brightness(0.8)' }} />
              <div className="absolute bottom-4 right-4 px-4 py-2"
                style={{ background: 'var(--gold)', fontFamily: 'var(--font-heading)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--black)' }}>
                З 2019 року
              </div>
            </div>
            {[
              'https://images.unsplash.com/photo-1622286342621-4bd786c2447c?w=500&q=80',
              'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=500&q=80'
            ].map((src, i) => (
              <div key={i} className="overflow-hidden group">
                <img src={src} alt="Барбершоп" loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  style={{ filter: 'saturate(0.65) brightness(0.8)' }} />
              </div>
            ))}
          </div>

          {/* Content */}
          <div>
            <p className="section-label mb-5">Про Борідний</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2rem,4vw,3.4rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 24 }}>
              Місце, де народжується <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>стиль</em>
            </h2>
            <div style={{ width: 48, height: 1, background: 'var(--gold)', opacity: 0.4, marginBottom: 24 }} />
            {['Борідний — це більше ніж барбершоп. Це простір, де чоловіки приходять не просто по стрижку, а по досвід. Чорний метал, тепле дерево і барберські крісла — наш інтер\'єр говорить про якість ще до того, як майстер взяв ножиці.',
              'Ми працюємо 24/7 на Оболонському проспекті, 40 — бо стиль не знає вихідних. Кожен клієнт отримує індивідуальний підхід та результат, яким пишається.'].map((p, i) => (
              <p key={i} style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, fontWeight: 300, marginBottom: 16 }}>{p}</p>
            ))}

            <div className="grid grid-cols-3 gap-6 py-8 my-8"
              style={{ borderTop: '1px solid rgba(255,255,255,0.07)', borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
              {[['5+','Років досвіду'], ['3K+','Клієнтів'], ['24/7','Щодня']].map(([v, l]) => (
                <div key={l}>
                  <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 700, color: 'var(--gold)', lineHeight: 1 }}>{v}</div>
                  <div style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gray)', marginTop: 4 }}>{l}</div>
                </div>
              ))}
            </div>

            <div className="flex gap-3 flex-wrap">
              <button onClick={() => setCheckoutOpen(true)} className="btn btn-gold" style={{ padding: '14px 28px' }}>Записатися</button>
              <a href="#contact" className="btn btn-outline" style={{ padding: '14px 28px' }}>Наша адреса</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
