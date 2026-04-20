'use client'
export default function Error({ reset }: { error: Error; reset: () => void }) {
  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', background: 'var(--black)', color: 'var(--white)', gap: 24 }}>
      <h2 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', color: 'var(--gold)' }}>Щось пішло не так</h2>
      <button onClick={() => reset()} style={{ background: 'var(--gold)', color: 'var(--black)', border: 'none', padding: '12px 28px', cursor: 'pointer', fontFamily: 'var(--font-heading)', letterSpacing: '0.1em' }}>
        Спробувати ще раз
      </button>
    </div>
  )
}
