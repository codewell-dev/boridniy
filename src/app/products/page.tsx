'use client'
import { useState, useMemo } from 'react'
import { PRODUCTS, Product } from '../lib/data'
import ProductCard from '../components/ProductCard'

const CATEGORIES = [
  { id: 'all', label: 'Все' },
  { id: 'pomade', label: 'Помада' },
  { id: 'oil', label: 'Олія & Бальзам' },
  { id: 'shampoo', label: 'Шампунь' },
  { id: 'cream', label: 'Крем' },
  { id: 'set', label: 'Набори' },
]

const SORT = [
  { id: 'default', label: 'За замовчуванням' },
  { id: 'price-asc', label: 'Ціна: від низької' },
  { id: 'price-desc', label: 'Ціна: від високої' },
]

export default function ProductsPage() {
  const [cat, setCat] = useState('all')
  const [sort, setSort] = useState('default')

  const filtered = useMemo(() => {
    let list = cat === 'all' ? [...PRODUCTS] : PRODUCTS.filter(p => p.category === cat)
    if (sort === 'price-asc') list.sort((a, b) => a.price - b.price)
    if (sort === 'price-desc') list.sort((a, b) => b.price - a.price)
    return list
  }, [cat, sort])

  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh' }}>
      {/* Page hero */}
      <div
        className="relative pt-36 pb-16 px-6 text-center overflow-hidden"
        style={{ background: 'var(--dark)' }}
      >
        <div
          className="absolute inset-0 opacity-10"
          style={{
            backgroundImage: "url('https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=1600&q=80')",
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        />
        <div className="relative z-10">
          <p className="section-label justify-center mb-4">Барбер-магазин</p>
          <h1
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.5rem, 6vw, 5rem)',
              fontWeight: 700,
              letterSpacing: '-0.02em',
              lineHeight: 1,
            }}
          >
            Преміум <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>косметика</em>
          </h1>
          <p className="mt-4 text-sm" style={{ color: 'rgba(255,255,255,0.4)' }}>
            {PRODUCTS.length} товарів від провідних брендів
          </p>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-14">
        {/* Toolbar */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-5 mb-10">
          {/* Category pills */}
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map(c => (
              <button
                key={c.id}
                onClick={() => setCat(c.id)}
                className="btn btn-sm"
                style={{
                  padding: '8px 16px',
                  fontSize: '11px',
                  background: cat === c.id ? 'var(--gold)' : 'transparent',
                  color: cat === c.id ? 'var(--black)' : 'rgba(255,255,255,0.6)',
                  border: cat === c.id ? '1px solid var(--gold)' : '1px solid rgba(255,255,255,0.15)',
                }}
              >
                {c.label}
              </button>
            ))}
          </div>

          {/* Sort */}
          <select
            value={sort}
            onChange={e => setSort(e.target.value)}
            style={{
              background: 'var(--dark2)',
              border: '1px solid rgba(255,255,255,0.12)',
              color: 'var(--white)',
              fontFamily: 'var(--font-heading)',
              fontSize: '11px',
              letterSpacing: '0.1em',
              textTransform: 'uppercase',
              padding: '10px 16px',
              outline: 'none',
              cursor: 'pointer',
            }}
          >
            {SORT.map(s => <option key={s.id} value={s.id}>{s.label}</option>)}
          </select>
        </div>

        {/* Count */}
        <p className="mb-8" style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', letterSpacing: '0.12em', color: 'var(--gray)' }}>
          Показано {filtered.length} товарів
        </p>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filtered.map((p, i) => (
              <div key={p.id} className="animate-fade-up" style={{ animationDelay: `${Math.min(i * 60, 360)}ms` }}>
                <ProductCard product={p} />
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-24">
            <p style={{ fontFamily: 'var(--font-display)', fontSize: '3rem', color: 'var(--gray)', opacity: 0.3 }}>∅</p>
            <p className="mt-4" style={{ color: 'var(--gray)', fontSize: '0.9rem' }}>Товари не знайдено</p>
          </div>
        )}
      </div>
    </div>
  )
}
