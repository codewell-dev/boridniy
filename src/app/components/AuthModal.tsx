'use client'
import { useState } from 'react'
import { useUI } from '../lib/store/UIContext'
import { useAuth } from '../lib/store/AuthContext'

export default function AuthModal() {
  const { authOpen, authMode, closeAuth, openAuth, showToast } = useUI()
  const { login } = useAuth()
  const [fields, setFields] = useState({ name: '', email: '', pw: '' })
  const [errors, setErrors] = useState<Record<string,string>>({})
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)

  if (!authOpen) return null

  const set = (k: string, v: string) => { setFields(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })) }

  const validate = () => {
    const e: Record<string,string> = {}
    if (authMode === 'register' && !fields.name.trim()) e.name = "Введіть ваше ім'я"
    if (authMode !== 'forgot' && (!fields.email || !fields.email.includes('@'))) e.email = 'Введіть коректний email'
    if (authMode !== 'forgot' && fields.pw.length < 6) e.pw = 'Мінімум 6 символів'
    if (authMode === 'forgot' && (!fields.email || !fields.email.includes('@'))) e.email = 'Введіть коректний email'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = () => {
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      setLoading(false)
      if (authMode === 'forgot') {
        closeAuth()
        showToast('📧', 'Лист надіслано!', 'Перевірте вашу пошту')
      } else {
        login({ name: authMode === 'register' ? fields.name : fields.email.split('@')[0], email: fields.email })
        closeAuth()
        showToast(authMode === 'register' ? '🎉' : '✅',
          authMode === 'register' ? 'Акаунт створено!' : 'Ласкаво просимо!',
          `Привіт, ${authMode === 'register' ? fields.name : fields.email.split('@')[0]}!`)
      }
      setFields({ name: '', email: '', pw: '' })
    }, 1300)
  }

  const Input = ({ label, id, type, placeholder, fieldKey, autoComplete }: any) => (
    <div className="mb-5">
      <label className="block mb-2" style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)' }}>
        {label}
      </label>
      <div className="relative">
        <input type={fieldKey === 'pw' ? (showPw ? 'text' : 'password') : type}
          placeholder={placeholder}
          autoComplete={autoComplete}
          value={(fields as any)[fieldKey]}
          onChange={e => set(fieldKey, e.target.value)}
          onKeyDown={e => e.key === 'Enter' && submit()}
          className={`form-input ${errors[fieldKey] ? 'error' : ''}`} />
        {fieldKey === 'pw' && (
          <button type="button" onClick={() => setShowPw(!showPw)}
            className="absolute right-4 top-1/2 -translate-y-1/2 transition-colors"
            style={{ color: 'var(--gray)', background: 'none', border: 'none', cursor: 'pointer', fontSize: '0.85rem' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray)')}
          >{showPw ? '🙈' : '👁'}</button>
        )}
      </div>
      {errors[fieldKey] && <p className="mt-1.5 text-xs" style={{ color: 'var(--red)' }}>{errors[fieldKey]}</p>}
    </div>
  )

  return (
    <>
      <div className="fixed inset-0 z-50 animate-overlay" style={{ background: 'rgba(0,0,0,0.82)', backdropFilter: 'blur(6px)' }}
        onClick={closeAuth} />
      <div className="fixed inset-0 z-50 flex items-center justify-center p-5 pointer-events-none">
        <div className="w-full max-w-md pointer-events-auto animate-fade-up" style={{ background: 'var(--dark2)', boxShadow: '0 32px 80px rgba(0,0,0,0.8)' }}>
          <div className="flex justify-between items-start p-8 pb-0">
            <div>
              <div className="flex items-center gap-2.5 mb-3">
                <div className="w-7 h-7 flex items-center justify-center font-bold text-sm"
                  style={{ background: 'var(--gold)', color: 'var(--black)', fontFamily: 'var(--font-display)' }}>Б</div>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 700, color: 'var(--white)' }}>
                  Борід<span style={{ color: 'var(--gold)' }}>ний</span>
                </span>
              </div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700 }}>
                {authMode === 'login' ? 'Вхід' : authMode === 'register' ? 'Реєстрація' : 'Забули пароль?'}
              </div>
              <div style={{ fontSize: '0.84rem', color: 'var(--gray)', marginTop: 5 }}>
                {authMode === 'login' ? 'Раді бачити тебе знову' : authMode === 'register' ? "Приєднуйся до Борідний" : 'Надішлемо інструкції на email'}
              </div>
            </div>
            <button onClick={closeAuth} className="w-8 h-8 flex items-center justify-center border transition-all"
              style={{ border: '1px solid rgba(255,255,255,0.1)', color: 'var(--gray)', background: 'none', cursor: 'pointer' }}
              onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--gold)' }}
              onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.1)'; (e.currentTarget as HTMLElement).style.color = 'var(--gray)' }}>✕</button>
          </div>

          <div className="p-8">
            {authMode === 'register' && <Input label="Ваше ім'я" fieldKey="name" type="text" placeholder="Іван Іванов" autoComplete="name" />}
            {authMode !== 'forgot' ? (
              <>
                <Input label="Email" fieldKey="email" type="email" placeholder="you@example.com" autoComplete="email" />
                <Input label="Пароль" fieldKey="pw" type="password" placeholder="••••••••" autoComplete={authMode === 'login' ? 'current-password' : 'new-password'} />
              </>
            ) : (
              <Input label="Email" fieldKey="email" type="email" placeholder="you@example.com" autoComplete="email" />
            )}

            {authMode === 'login' && (
              <div className="flex justify-between items-center mb-5">
                <label className="flex items-center gap-2 cursor-pointer text-sm" style={{ color: 'var(--gray)' }}>
                  <input type="checkbox" style={{ accentColor: 'var(--gold)' }} /> Запам'ятати мене
                </label>
                <span onClick={() => openAuth('forgot')} className="text-sm cursor-pointer transition-opacity hover:opacity-70" style={{ color: 'var(--gold)' }}>
                  Забули пароль?
                </span>
              </div>
            )}

            <button onClick={submit} disabled={loading}
              className={`btn btn-gold w-full justify-center ${loading ? 'btn-loading' : ''}`}
              style={{ padding: '14px', marginBottom: 20 }}>
              {authMode === 'login' ? 'Увійти' : authMode === 'register' ? 'Зареєструватися' : 'Надіслати'}
            </button>

            <div className="text-center text-sm" style={{ color: 'var(--gray)' }}>
              {authMode === 'login' ? (
                <>Немає акаунту?{' '}<span onClick={() => openAuth('register')} className="cursor-pointer hover:underline" style={{ color: 'var(--gold)' }}>Зареєструватися</span></>
              ) : authMode === 'register' ? (
                <>Вже є акаунт?{' '}<span onClick={() => openAuth('login')} className="cursor-pointer hover:underline" style={{ color: 'var(--gold)' }}>Увійти</span></>
              ) : (
                <span onClick={() => openAuth('login')} className="cursor-pointer hover:underline" style={{ color: 'var(--gold)' }}>← Назад до входу</span>
              )}
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
