'use client'
export default function GlobalError({ reset }: { error: Error; reset: () => void }) {
  return (
    <html><body style={{ margin: 0, background: '#080808', color: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'center', minHeight: '100vh', fontFamily: 'sans-serif' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ color: '#C9A84C', marginBottom: 16 }}>Критична помилка</h2>
        <button onClick={() => reset()} style={{ background: '#C9A84C', color: '#080808', border: 'none', padding: '12px 24px', cursor: 'pointer' }}>Перезавантажити</button>
      </div>
    </body></html>
  )
}
