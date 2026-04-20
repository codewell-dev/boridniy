'use client'
import { useCart } from '../lib/store/CartContext'
import { useUI } from '../lib/store/UIContext'

export default function CartDrawer() {
  const { items, remove, setQty, total, count } = useCart()
  const { cartOpen, setCartOpen, setCheckoutOpen, showToast } = useUI()

  const handleRemove = (id: number, name: string) => {
    remove(id)
    showToast('✕', name, 'Видалено з кошика')
  }

  if (!cartOpen) return null

  return (
    <>
      <div className="fixed inset-0 z-40 animate-overlay" style={{ background: 'rgba(0,0,0,0.72)' }}
        onClick={() => setCartOpen(false)} />
      <aside className="fixed top-0 right-0 bottom-0 z-50 flex flex-col w-full max-w-md animate-drawer"
        style={{ background: 'var(--dark2)', boxShadow: '-8px 0 48px rgba(0,0,0,0.7)' }}
        role="dialog" aria-modal="true" aria-label="Кошик">

        <div className="flex items-center justify-between px-6 py-5" style={{ borderBottom: '1px solid rgba(255,255,255,0.07)' }}>
          <h3 style={{ fontFamily: 'var(--font-heading)', fontSize: '14px', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
            Кошик {count > 0 && <span style={{ color: 'var(--gold)' }}>({count})</span>}
          </h3>
          <button onClick={() => setCartOpen(false)}
            className="w-9 h-9 flex items-center justify-center border transition-all duration-200"
            style={{ border: '1px solid rgba(255,255,255,0.12)', color: 'var(--gray)' }}
            onMouseEnter={e => { (e.currentTarget as HTMLElement).style.borderColor = 'var(--gold)'; (e.currentTarget as HTMLElement).style.color = 'var(--gold)' }}
            onMouseLeave={e => { (e.currentTarget as HTMLElement).style.borderColor = 'rgba(255,255,255,0.12)'; (e.currentTarget as HTMLElement).style.color = 'var(--gray)' }}
            aria-label="Закрити">✕</button>
        </div>

        <div className="flex-1 overflow-y-auto p-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center gap-4" style={{ color: 'var(--gray)' }}>
              <span className="text-5xl opacity-25">🛍</span>
              <p className="text-sm text-center">Кошик порожній.<br />Додайте товари з магазину.</p>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {items.map(item => (
                <div key={item.id} className="flex gap-3 p-4 relative animate-fade-up" style={{ background: 'var(--dark3)' }}>
                  <img src={item.img} alt={item.name} className="w-18 h-18 object-cover flex-shrink-0" style={{ width: 72, height: 72 }} />
                  <div className="flex-1 min-w-0">
                    <div style={{ fontFamily: 'var(--font-display)', fontSize: '1rem', fontWeight: 600, marginBottom: 3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                      {item.name}
                    </div>
                    <div style={{ color: 'var(--gold)', fontSize: '0.9rem', marginBottom: 10, fontFamily: 'var(--font-display)' }}>
                      ₴{item.price} × {item.qty} = ₴{item.price * item.qty}
                    </div>
                    <div className="flex items-center" style={{ border: '1px solid rgba(255,255,255,0.1)', width: 'fit-content' }}>
                      {[-1, null, 1].map((d, i) =>
                        d === null ? (
                          <span key="v" className="w-8 text-center text-sm font-semibold"
                            style={{ fontFamily: 'var(--font-heading)', borderLeft: '1px solid rgba(255,255,255,0.1)', borderRight: '1px solid rgba(255,255,255,0.1)', padding: '6px 0' }}>
                            {item.qty}
                          </span>
                        ) : (
                          <button key={d} onClick={() => setQty(item.id, item.qty + d)}
                            className="w-8 h-8 flex items-center justify-center transition-all text-base"
                            style={{ color: 'var(--white)' }}
                            onMouseEnter={e => (e.currentTarget.style.color = 'var(--gold)')}
                            onMouseLeave={e => (e.currentTarget.style.color = 'var(--white)')}
                          >{d === -1 ? '−' : '+'}</button>
                        )
                      )}
                    </div>
                  </div>
                  <button onClick={() => handleRemove(item.id, item.name)}
                    className="absolute top-3 right-3 text-xs transition-colors"
                    style={{ color: 'var(--gray2)', background: 'none', border: 'none', cursor: 'pointer' }}
                    onMouseEnter={e => (e.currentTarget.style.color = '#D64444')}
                    onMouseLeave={e => (e.currentTarget.style.color = 'var(--gray2)')}
                    aria-label="Видалити">✕</button>
                </div>
              ))}
            </div>
          )}
        </div>

        {items.length > 0 && (
          <div className="p-6" style={{ borderTop: '1px solid rgba(255,255,255,0.07)' }}>
            <div className="flex justify-between items-baseline mb-5">
              <span style={{ fontFamily: 'var(--font-heading)', fontSize: '11px', letterSpacing: '0.18em', textTransform: 'uppercase', color: 'var(--gray)' }}>Загальна сума</span>
              <span style={{ fontFamily: 'var(--font-display)', fontSize: '1.8rem', fontWeight: 700, color: 'var(--gold)' }}>₴{total}</span>
            </div>
            <button onClick={() => { setCartOpen(false); setCheckoutOpen(true) }}
              className="btn btn-gold w-full justify-center mb-2" style={{ padding: '14px' }}>
              Оформити замовлення
            </button>
            <button onClick={() => setCartOpen(false)}
              className="btn btn-outline w-full justify-center" style={{ padding: '12px' }}>
              Продовжити покупки
            </button>
          </div>
        )}
      </aside>
    </>
  )
}
