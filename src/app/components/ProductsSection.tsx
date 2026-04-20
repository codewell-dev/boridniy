import Link from 'next/link'
import { PRODUCTS } from '../lib/data'
import ProductCard from './ProductCard'

export default function ProductsSection() {
  const featured = PRODUCTS.slice(0, 6)
  return (
    <section id="products" className="py-24" style={{ background: 'var(--dark)' }}>
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-14">
          <div>
            <p className="section-label mb-4">Барбер-магазин</p>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 'clamp(2.2rem,5vw,3.8rem)', fontWeight: 700, letterSpacing: '-0.02em', lineHeight: 1.1 }}>
              Преміум <em style={{ fontStyle: 'italic', color: 'var(--gold)' }}>косметика</em>
            </h2>
          </div>
          <p style={{ fontSize: '0.88rem', color: 'var(--gray)', maxWidth: 280, lineHeight: 1.6 }}>
            Тільки перевірена косметика від брендів, якими користуються наші майстри
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featured.map(p => <ProductCard key={p.id} product={p} />)}
        </div>

        <div className="mt-12 text-center">
          <Link href="/products" className="btn btn-outline" style={{ padding: '14px 36px' }}>
            Переглянути всі товари →
          </Link>
        </div>
      </div>
    </section>
  )
}
