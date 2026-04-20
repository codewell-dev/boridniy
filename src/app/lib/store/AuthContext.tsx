'use client'
import { createContext, useContext, useEffect, useState, ReactNode } from 'react'

export interface AuthUser { name: string; email: string }

const AuthCtx = createContext<{
  user: AuthUser | null
  login: (user: AuthUser) => void
  logout: () => void
} | null>(null)

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<AuthUser | null>(null)

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('boridny_auth') || 'null')
      if (saved) setUser(saved)
    } catch {}
  }, [])

  const login = (u: AuthUser) => {
    setUser(u)
    localStorage.setItem('boridny_auth', JSON.stringify(u))
  }
  const logout = () => {
    setUser(null)
    localStorage.removeItem('boridny_auth')
  }

  return <AuthCtx.Provider value={{ user, login, logout }}>{children}</AuthCtx.Provider>
}

export const useAuth = () => {
  const ctx = useContext(AuthCtx)
  if (!ctx) throw new Error('useAuth must be inside AuthProvider')
  return ctx
}
