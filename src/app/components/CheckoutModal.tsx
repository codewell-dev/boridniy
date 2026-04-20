'use client'
import { useState } from 'react'
import { useUI } from '../lib/store/UIContext'
import { useCart } from '../lib/store/CartContext'
import { useAuth } from '../lib/store/AuthContext'

export default function CheckoutModal() {
  const { checkoutOpen, setCheckoutOpen, showToast } = useUI()
  const { items, total, clear } = useCart()
  const { user } = useAuth()
  const [fields, setFields] = useState({ name: user?.name || '', phone: '', comment: '' })
  const [errors, setErrors] = useState<Record<string,string>>({})
  const [loading, setLoading] = useState(false)

  if (!checkoutOpen) return null

  const set = (k: string, v: string) => { setFields(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })) }

  const submit = () => {
    const e: Record<string,string> = {}
    if (!fields.name.trim()) e.name = "Введіть ваше ім'я"
    if (!fields.phone || fields.phone.length < 10) e.phone = 'Введіть коректний номер'
    setErrors(e)
    if (Object.keys(e).length > 0) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      clear()
      setCheckoutOpen(false)
      setFields({ name: '', phone: '', comment: '' })
      showToast('🎉', 'Замовлення прийнято!', "Ми зв'яжемося з вами найближчим часом")
    }, 1800)
  }

  return (
    <>
      <div className="fixed inset-0 z-50 animate-overlay" style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(6px)' }}
        onClick={() => setCheckoutOpen(false)} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-5 pointer-events-none">
        <div className="w-full max-w-md pointer-events-auto animate-fade-up overflow-y-auto" style={{ maxHeight: '90vh', background: 'var(--dark2)', boxShadow: '0 32px 80px rgba(0,0,0,0.8)' }}>
          <div className="flex justify-between items-start p-8 pb-0">
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700 }}>Оформити запис</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--gray)', marginTop: 5 }}>Заповніть форму — ми зв'яжемося з вами</div>
            </div>
            <button onClick={() => setCheckoutOpen(false)}
              className="w-8 h-8 flex items-center justify-center border transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'var(--gray)', background: 'none', cursor: 'pointer' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--gold)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color = 'var(--gray)' }}>✕</button>
          </div>

          <div className="p-8">
            {[
              { label: "Ваше ім'я", key: 'name', type: 'text', placeholder: 'Іван Іванов', auto: 'name' },
              { label: 'Номер телефону', key: 'phone', type: 'tel', placeholder: '+38 (050) 000-00-00', auto: 'tel' },
            ].map(f => (
              <div key={f.key} className="mb-5">
                <label className="block mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)' }}>{f.label}</label>
                <input type={f.type} placeholder={f.placeholder} autoComplete={f.auto}
                  value={(fields as any)[f.key]}
                  onChange={e => set(f.key, e.target.value)}
                  className={`form-input ${errors[f.key] ? 'error' : ''}`} />
                {errors[f.key] && <p className="mt-1.5 text-xs" style={{ color: 'var(--red)' }}>{errors[f.key]}</p>}
              </div>
            ))}
            <div className="mb-5">
              <label className="block mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                Коментар (необов'язково)
              </label>
              <textarea rows={3} placeholder="Час запису, побажання до майстра..."
                value={fields.comment} onChange={e => set('comment', e.target.value)}
                className="form-input" style={{ resize: 'vertical' }} />
            </div>

            {items.length > 0 && (
              <div className="mb-6 p-4" style={{ background: 'var(--dark3)' }}>
                <div style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 10 }}>
                  Ваше замовлення
                </div>
                {items.map(i => (
                  <div key={i.id} className="flex justify-between text-sm py-1" style={{ color: 'var(--gray)' }}>
                    <span>{i.name} × {i.qty}</span>
                    <span>₴{i.price * i.qty}</span>
                  </div>
                ))}
                <div className="flex justify-between items-baseline pt-3 mt-3" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--gray)' }}>Разом</span>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.3rem', fontWeight: 700, color: 'var(--gold)' }}>₴{total}</span>
                </div>
              </div>
            )}

            <button onClick={submit} disabled={loading}
              className={`btn btn-gold w-full justify-center ${loading ? 'btn-loading' : ''}`}
              style={{ padding: '16px' }}>
              Оформити замовлення
            </button>
          </div>
        </div>
      </div>
    </>
  )
}
