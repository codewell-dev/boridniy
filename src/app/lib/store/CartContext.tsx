'use client'
import { createContext, useContext, useEffect, useReducer, ReactNode } from 'react'

export interface CartItem {
  id: number
  name: string
  price: number
  img: string
  qty: number
}

interface CartState { items: CartItem[] }
type CartAction =
  | { type: 'ADD'; item: Omit<CartItem, 'qty'> }
  | { type: 'REMOVE'; id: number }
  | { type: 'SET_QTY'; id: number; qty: number }
  | { type: 'CLEAR' }
  | { type: 'HYDRATE'; items: CartItem[] }

function cartReducer(state: CartState, action: CartAction): CartState {
  switch (action.type) {
    case 'HYDRATE': return { items: action.items }
    case 'ADD': {
      const existing = state.items.find(i => i.id === action.item.id)
      if (existing) return { items: state.items.map(i => i.id === action.item.id ? { ...i, qty: i.qty + 1 } : i) }
      return { items: [...state.items, { ...action.item, qty: 1 }] }
    }
    case 'REMOVE': return { items: state.items.filter(i => i.id !== action.id) }
    case 'SET_QTY': {
      if (action.qty <= 0) return { items: state.items.filter(i => i.id !== action.id) }
      return { items: state.items.map(i => i.id === action.id ? { ...i, qty: action.qty } : i) }
    }
    case 'CLEAR': return { items: [] }
    default: return state
  }
}

const CartCtx = createContext<{
  items: CartItem[]
  add: (item: Omit<CartItem, 'qty'>) => void
  remove: (id: number) => void
  setQty: (id: number, qty: number) => void
  clear: () => void
  total: number
  count: number
} | null>(null)

export function CartProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(cartReducer, { items: [] })

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('boridny_cart') || '[]')
      dispatch({ type: 'HYDRATE', items: saved })
    } catch {}
  }, [])

  useEffect(() => {
    localStorage.setItem('boridny_cart', JSON.stringify(state.items))
  }, [state.items])

  const total = state.items.reduce((s, i) => s + i.price * i.qty, 0)
  const count = state.items.reduce((s, i) => s + i.qty, 0)

  return (
    <CartCtx.Provider value={{
      items: state.items,
      add: item => dispatch({ type: 'ADD', item }),
      remove: id => dispatch({ type: 'REMOVE', id }),
      setQty: (id, qty) => dispatch({ type: 'SET_QTY', id, qty }),
      clear: () => dispatch({ type: 'CLEAR' }),
      total, count,
    }}>
      {children}
    </CartCtx.Provider>
  )
}

export const useCart = () => {
  const ctx = useContext(CartCtx)
  if (!ctx) throw new Error('useCart must be inside CartProvider')
  return ctx
}
