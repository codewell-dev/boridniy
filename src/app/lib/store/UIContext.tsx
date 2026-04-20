'use client'
import { createContext, useContext, useState, ReactNode, useCallback } from 'react'

interface Toast { id: number; icon: string; title: string; subtitle: string; leaving?: boolean }

const UICtx = createContext<{
  cartOpen: boolean
  setCartOpen: (v: boolean) => void
  authOpen: boolean
  authMode: 'login' | 'register' | 'forgot'
  openAuth: (mode?: 'login' | 'register' | 'forgot') => void
  closeAuth: () => void
  checkoutOpen: boolean
  setCheckoutOpen: (v: boolean) => void
  toasts: Toast[]
  showToast: (icon: string, title: string, subtitle: string) => void
} | null>(null)

let toastId = 0

export function UIProvider({ children }: { children: ReactNode }) {
  const [cartOpen, setCartOpen] = useState(false)
  const [authOpen, setAuthOpen] = useState(false)
  const [authMode, setAuthMode] = useState<'login' | 'register' | 'forgot'>('login')
  const [checkoutOpen, setCheckoutOpen] = useState(false)
  const [toasts, setToasts] = useState<Toast[]>([])

  const openAuth = (mode: 'login' | 'register' | 'forgot' = 'login') => {
    setAuthMode(mode)
    setAuthOpen(true)
  }
  const closeAuth = () => setAuthOpen(false)

  const showToast = useCallback((icon: string, title: string, subtitle: string) => {
    const id = ++toastId
    setToasts(prev => [...prev, { id, icon, title, subtitle }])
    setTimeout(() => {
      setToasts(prev => prev.map(t => t.id === id ? { ...t, leaving: true } : t))
      setTimeout(() => setToasts(prev => prev.filter(t => t.id !== id)), 300)
    }, 3000)
  }, [])

  return (
    <UICtx.Provider value={{
      cartOpen, setCartOpen,
      authOpen, authMode, openAuth, closeAuth,
      checkoutOpen, setCheckoutOpen,
      toasts, showToast,
    }}>
      {children}
    </UICtx.Provider>
  )
}

export const useUI = () => {
  const ctx = useContext(UICtx)
  if (!ctx) throw new Error('useUI must be inside UIProvider')
  return ctx
}
