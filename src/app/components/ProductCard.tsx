'use client'
import Link from 'next/link'
import { Product } from '../lib/data'
import { useCart } from '../lib/store/CartContext'
import { useUI } from '../lib/store/UIContext'

export default function ProductCard({ product }: { product: Product }) {
  const { add } = useCart()
  const { showToast } = useUI()

  const handleAdd = (e: React.MouseEvent) => {
    e.preventDefault()
    add({ id: product.id, name: product.name, price: product.price, img: product.img })
    showToast('🛍', product.name, 'Додано до кошика')
  }

  return (
    <Link href={`/products/${product.slug}`} className="product-card block group">
      <div className="img-wrap relative overflow-hidden" style={{ aspectRatio: '4/3', background: 'var(--dark3)' }}>
        <img src={product.img} alt={product.name} loading="lazy" className="w-full h-full object-cover" />
        <div className="overlay absolute inset-0 flex items-center justify-center" style={{ background: 'rgba(8,8,8,0.55)' }}>
          <button onClick={handleAdd} className="btn btn-gold btn-sm">Швидко додати</button>
        </div>
        {product.badge && (
          <span className="absolute top-3 left-3 z-10 px-2.5 py-1"
            style={{ background: 'var(--gold)', color: 'var(--black)', fontFamily: 'var(--font-heading)', fontSize: '9px', fontWeight: 700, letterSpacing: '0.18em', textTransform: 'uppercase' }}>
            {product.badge}
          </span>
        )}
      </div>
      <div className="p-6">
        <p style={{ fontFamily: 'var(--font-heading)', fontSize: '10px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'var(--gold)', opacity: 0.8, marginBottom: 6 }}>
          {product.brand}
        </p>
        <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.25rem', fontWeight: 700, marginBottom: 6, lineHeight: 1.2, color: 'var(--white)' }}>
          {product.name}
        </h3>
        <p style={{ fontSize: '0.82rem', color: 'var(--gray)', lineHeight: 1.6, marginBottom: 20 }}>{product.desc}</p>
        <div className="flex items-center justify-between gap-3">
          <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.5rem', fontWeight: 700, color: 'var(--gold)' }}>
            ₴{product.price}
          </span>
          <button onClick={handleAdd} className="btn btn-outline-gold">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/>
            </svg>
            До кошика
          </button>
        </div>
      </div>
    </Link>
  )
}
