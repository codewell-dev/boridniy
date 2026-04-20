'use client'
import { useState } from 'react'
import { useRouter } from 'next/navigation'
import Link from 'next/link'
import { useAuth } from '../lib/store/AuthContext'
import { useUI } from '../lib/store/UIContext'

export default function LoginPage() {
  const router = useRouter()
  const { login } = useAuth()
  const { showToast } = useUI()
  const [mode, setMode] = useState<'login' | 'register'>('login')
  const [fields, setFields] = useState({ name: '', email: '', pw: '' })
  const [errors, setErrors] = useState<Record<string,string>>({})
  const [loading, setLoading] = useState(false)
  const [showPw, setShowPw] = useState(false)

  const set = (k: string, v: string) => { setFields(f => ({ ...f, [k]: v })); setErrors(e => ({ ...e, [k]: '' })) }

  const validate = () => {
    const e: Record<string,string> = {}
    if (mode === 'register' && !fields.name.trim()) e.name = "Введіть ваше ім'я"
    if (!fields.email || !fields.email.includes('@')) e.email = 'Введіть коректний email'
    if (fields.pw.length < 6) e.pw = 'Мінімум 6 символів'
    setErrors(e)
    return Object.keys(e).length === 0
  }

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!validate()) return
    setLoading(true)
    setTimeout(() => {
      const name = mode === 'register' ? fields.name : fields.email.split('@')[0]
      login({ name, email: fields.email })
      showToast(mode === 'register' ? '🎉' : '✅', mode === 'register' ? 'Акаунт створено!' : 'Ласкаво просимо!', `Привіт, ${name}!`)
      router.push('/')
    }, 1300)
  }

  return (
    <div
      className="min-h-screen flex items-center justify-center px-5"
      style={{ background: 'var(--black)', paddingTop: 80 }}
    >
      {/* BG pattern */}
      <div
        className="fixed inset-0 opacity-5 pointer-events-none"
        style={{ backgroundImage: "url('https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1600&q=80')", backgroundSize: 'cover', backgroundPosition: 'center' }}
      />

      <div className="w-full max-w-md relative z-10 animate-fade-up">
        {/* Logo */}
        <div className="text-center mb-8">
          <Link href="/" className="inline-flex items-center gap-3">
            <div
              className="w-10 h-10 flex items-center justify-center text-xl font-bold"
              style={{ background: 'var(--gold)', color: 'var(--black)', fontFamily: 'var(--font-display)' }}
            >Б</div>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.6rem', fontWeight: 700, letterSpacing: '0.04em' }}>
              Борід<span style={{ color: 'var(--gold)' }}>ний</span>
            </span>
          </Link>
        </div>

        {/* Card */}
        <div style={{ background: 'var(--dark2)', boxShadow: '0 32px 80px rgba(0,0,0,0.7)' }}>
          {/* Tabs */}
          <div className="grid grid-cols-2" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
            {(['login', 'register'] as const).map(m => (
              <button
                key={m}
                onClick={() => { setMode(m); setErrors({}) }}
                style={{
                  padding: '18px',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '12px',
                  letterSpacing: '0.18em',
                  textTransform: 'uppercase',
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  borderBottom: mode === m ? '2px solid var(--gold)' : '2px solid transparent',
                  color: mode === m ? 'var(--gold)' : 'var(--gray)',
                  transition: 'all 0.2s',
                }}
              >
                {m === 'login' ? 'Вхід' : 'Реєстрація'}
              </button>
            ))}
          </div>

          <form onSubmit={submit} className="p-8" noValidate>
            <div className="mb-2">
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: '2rem', fontWeight: 700, marginBottom: 4 }}>
                {mode === 'login' ? 'Вхід' : 'Реєстрація'}
              </h1>
              <p style={{ fontSize: '0.84rem', color: 'var(--gray)' }}>
                {mode === 'login' ? 'Раді бачити тебе знову' : "Приєднуйся до Борідний"}
              </p>
            </div>

            <div className="mt-7 flex flex-col gap-5">
              {mode === 'register' && (
                <div>
                  <label style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                    Ваше ім'я
                  </label>
                  <input
                    type="text" placeholder="Іван Іванов" autoComplete="name"
                    value={fields.name} onChange={e => set('name', e.target.value)}
                    className={`form-input ${errors.name ? 'error' : ''}`}
                  />
                  {errors.name && <p className="mt-1.5 text-xs" style={{ color: 'var(--red)' }}>{errors.name}</p>}
                </div>
              )}
              <div>
                <label style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)', display: 'block', marginBottom: 8 }}>
                  Email
                </label>
                <input
                  type="email" placeholder="you@example.com" autoComplete="email"
                  value={fields.email} onChange={e => set('email', e.target.value)}
                  className={`form-input ${errors.email ? 'error' : ''}`}
                />
                {errors.email && <p className="mt-1.5 text-xs" style={{ color: 'var(--red)' }}>{errors.email}</p>}
              </div>
              <div>
                <div className="flex justify-between items-center mb-2">
                  <label style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.2em', textTransform: 'uppercase', color: 'var(--gold)' }}>
                    Пароль
                  </label>
                  {mode === 'login' && (
                    <span style={{ fontSize: '12px', color: 'var(--gold)', cursor: 'pointer' }}>Забули пароль?</span>
                  )}
                </div>
                <div className="relative">
                  <input
                    type={showPw ? 'text' : 'password'}
                    placeholder="••••••••"
                    autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    value={fields.pw} onChange={e => set('pw', e.target.value)}
                    className={`form-input ${errors.pw ? 'error' : ''}`}
                    style={{ paddingRight: 48 }}
                  />
                  <button
                    type="button" onClick={() => setShowPw(!showPw)}
                    className="absolute right-4 top-1/2 -translate-y-1/2"
                    style={{ background: 'none', border: 'none', cursor: 'pointer', color: 'var(--gray)', fontSize: '0.85rem', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray)')}
                  >{showPw ? '🙈' : '👁'}</button>
                </div>
                {errors.pw && <p className="mt-1.5 text-xs" style={{ color: 'var(--red)' }}>{errors.pw}</p>}
              </div>
            </div>

            <button
              type="submit" disabled={loading}
              className={`btn btn-gold w-full justify-center mt-7 ${loading ? 'btn-loading' : ''}`}
              style={{ padding: '16px' }}
            >
              {mode === 'login' ? 'Увійти' : 'Створити акаунт'}
            </button>

            <p className="text-center mt-5 text-sm" style={{ color: 'var(--gray)' }}>
              {mode === 'login'
                ? <>Немає акаунту?{' '}<span onClick={() => setMode('register')} className="cursor-pointer hover:underline" style={{ color: 'var(--gold)' }}>Зареєструватися</span></>
                : <>Вже є акаунт?{' '}<span onClick={() => setMode('login')} className="cursor-pointer hover:underline" style={{ color: 'var(--gold)' }}>Увійти</span></>
              }
            </p>
          </form>
        </div>

        <p className="text-center mt-6">
          <Link href="/" style={{ fontSize: '0.82rem', color: 'var(--gray)', transition: 'color 0.2s' }}
            onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
            onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray)')}
          >← Повернутися на головну</Link>
        </p>
      </div>
    </div>
  )
}
