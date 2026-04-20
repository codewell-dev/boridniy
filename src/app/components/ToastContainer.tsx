'use client'
import { useUI } from '../lib/store/UIContext'

export default function ToastContainer() {
  const { toasts } = useUI()
  if (toasts.length === 0) return null
  return (
    <div className="fixed top-24 right-5 z-[2000] flex flex-col gap-2 pointer-events-none" aria-live="polite">
      {toasts.map(t => (
        <div
          key={t.id}
          className={`flex items-center gap-3 pointer-events-auto ${t.leaving ? 'animate-toast-out' : 'animate-toast-in'}`}
          style={{
            background: 'var(--dark3)',
            border: '1px solid rgba(201,168,76,0.2)',
            borderLeft: '3px solid var(--gold)',
            padding: '14px 18px',
            maxWidth: 320,
            boxShadow: '0 8px 32px rgba(0,0,0,0.6)',
          }}
          role="alert"
        >
          <span style={{ fontSize: '1.2rem', flexShrink: 0 }}>{t.icon}</span>
          <div>
            <div style={{ fontSize: '0.85rem', fontWeight: 600, color: 'var(--white)', marginBottom: 2 }}>{t.title}</div>
            <div style={{ fontSize: '0.78rem', color: 'var(--gray)' }}>{t.subtitle}</div>
          </div>
        </div>
      ))}
    </div>
  )
}
