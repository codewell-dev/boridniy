'use client'
import { useState } from 'react'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { PRODUCTS } from '../../lib/data'
import { useCart } from '../../lib/store/CartContext'
import { useUI } from '../../lib/store/UIContext'

interface Props { params: { slug: string } }

export default function ProductDetailPage({ params }: Props) {
  const product = PRODUCTS.find(p => p.slug === params.slug)
  if (!product) notFound()

  const { add } = useCart()
  const { showToast, setCheckoutOpen, setCartOpen } = useUI()
  const [qty, setQty] = useState(1)
  const [added, setAdded] = useState(false)

  const related = PRODUCTS.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3)

  const handleAdd = () => {
    for (let i = 0; i < qty; i++) {
      add({ id: product.id, name: product.name, price: product.price, img: product.img })
    }
    showToast('🛍', product.name, 'Додано до кошика')
    setAdded(true)
    setTimeout(() => setAdded(false), 2000)
  }

  const handleBuyNow = () => {
    handleAdd()
    setTimeout(() => { setCartOpen(false); setCheckoutOpen(true) }, 100)
  }

  return (
    <div style={{ background: 'var(--black)', minHeight: '100vh', paddingTop: 80 }}>
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Breadcrumb */}
        <nav className="flex items-center gap-2 mb-12">
          {[
            { label: 'Головна', href: '/' },
            { label: 'Магазин', href: '/products' },
            { label: product.name },
          ].map((item, i, arr) => (
            <span key={i} className="flex items-center gap-2">
              {item.href
                ? <Link href={item.href}
                    style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--gray)', transition: 'color 0.2s' }}
                    onMouseEnter={e => (e.currentTarget.style.color = 'var(--white)')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray)')}
                  >{item.label}</Link>
                : <span style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--white)' }}>{item.label}</span>
              }
              {i < arr.length - 1 && <span style={{ color: 'rgba(255,255,255,0.2)', fontSize: '0.7rem' }}>/</span>}
            </span>
          ))}
        </nav>

        {/* Main grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-24">
          {/* Image */}
          <div className="relative overflow-hidden" style={{ aspectRatio: '4/3', background: 'var(--dark2)' }}>
            <img
              src={product.img}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span
                className="absolute top-4 left-4"
                style={{
                  background: 'var(--gold)', color: 'var(--black)',
                  fontFamily: 'var(--font-heading)', fontSize: '10px',
                  fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase',
                  padding: '5px 12px',
                }}
              >
                {product.badge}
              </span>
            )}
          </div>

          {/* Info */}
          <div className="flex flex-col">
            <p style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', marginBottom: 8 }}>
              {product.brand}
            </p>
            <h1
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                lineHeight: 1.15,
                marginBottom: 20,
              }}
            >
              {product.name}
            </h1>

            <div style={{ width: 48, height: 1, background: 'var(--gold)', opacity: 0.4, marginBottom: 24 }} />

            <p style={{ fontSize: '0.9rem', color: 'rgba(255,255,255,0.5)', lineHeight: 1.8, fontWeight: 300, marginBottom: 32 }}>
              {product.desc}
            </p>

            {/* Price */}
            <div style={{ fontFamily: 'var(--font-display)', fontSize: '2.8rem', fontWeight: 700, color: 'var(--gold)', marginBottom: 32 }}>
              ₴{product.price}
              <span style={{ fontFamily: 'var(--font-body)', fontSize: '1rem', color: 'var(--gray)', fontWeight: 400, marginLeft: 8 }}>грн</span>
            </div>

            {/* Qty */}
            <div className="flex items-center gap-4 mb-6">
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray)' }}>Кількість</span>
              <div className="flex items-center" style={{ border: '1px solid rgba(255,255,255,0.12)' }}>
                <button
                  onClick={() => setQty(q => Math.max(1, q - 1))}
                  className="w-10 h-10 flex items-center justify-center text-lg transition-colors"
                  style={{ color: 'var(--white)', background: 'none', border: 'none', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--white)')}
                >−</button>
                <span
                  className="w-12 text-center"
                  style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', borderLeft: '1px solid rgba(255,255,255,0.12)', borderRight: '1px solid rgba(255,255,255,0.12)', padding: '8px 0' }}
                >{qty}</span>
                <button
                  onClick={() => setQty(q => q + 1)}
                  className="w-10 h-10 flex items-center justify-center text-lg transition-colors"
                  style={{ color: 'var(--white)', background: 'none', border: 'none', cursor: 'pointer' }}
                  onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                  onMouseLeave={e => (e.currentTarget.style.color = 'var(--white)')}
                >+</button>
              </div>
            </div>

            {/* CTAs */}
            <div className="flex flex-col sm:flex-row gap-3 mb-8">
              <button
                onClick={handleAdd}
                className="btn flex-1 justify-center"
                style={{
                  padding: '16px',
                  background: added ? 'var(--gold)' : 'var(--gold)',
                  color: 'var(--black)',
                  fontFamily: 'var(--font-heading)',
                  fontSize: '12px',
                  fontWeight: 700,
                  letterSpacing: '0.14em',
                  textTransform: 'uppercase',
                  transition: 'all 0.25s',
                  border: 'none',
                  cursor: 'pointer',
                }}
              >
                {added ? '✓ Додано до кошика' : 'До кошика'}
              </button>
              <button
                onClick={handleBuyNow}
                className="btn btn-outline flex-1 justify-center"
                style={{ padding: '16px' }}
              >
                Купити зараз
              </button>
            </div>

            {/* Trust */}
            <div className="grid grid-cols-2 gap-3 pt-6" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
              {[
                { icon: '🚚', title: 'Безкоштовна доставка', sub: 'Від ₴1200' },
                { icon: '🛡', title: 'Повернення 30 днів', sub: 'Без зайвих питань' },
              ].map(item => (
                <div
                  key={item.title}
                  className="flex items-center gap-3 p-3"
                  style={{ background: 'var(--dark2)' }}
                >
                  <span style={{ fontSize: '1.2rem' }}>{item.icon}</span>
                  <div>
                    <div style={{ fontSize: '12px', fontWeight: 600, color: 'var(--white)' }}>{item.title}</div>
                    <div style={{ fontSize: '11px', color: 'var(--gray)' }}>{item.sub}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <section>
            <p className="section-label mb-4">Вам також сподобається</p>
            <h2
              style={{
                fontFamily: 'var(--font-display)',
                fontSize: 'clamp(1.8rem, 3vw, 2.8rem)',
                fontWeight: 700,
                letterSpacing: '-0.02em',
                marginBottom: 40,
              }}
            >
              Схожі <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>товари</em>
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {related.map(p => {
                // inline card to avoid import loop issues
                return (
                  <Link key={p.id} href={`/products/${p.slug}`} className="product-card block group">
                    <div className="img-wrap relative overflow-hidden" style={{ aspectRatio: '4/3', background: 'var(--dark3)' }}>
                      <img src={p.img} alt={p.name} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                    <div className="p-6">
                      <p style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', opacity: 0.8, marginBottom: 6 }}>{p.brand}</p>
                      <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.2rem', fontWeight: 700, marginBottom: 12 }}>{p.name}</h3>
                      <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.4rem', fontWeight: 700, color: 'var(--gold)' }}>₴{p.price}</span>
                    </div>
                  </Link>
                )
              })}
            </div>
          </section>
        )}
      </div>
    </div>
  )
}
