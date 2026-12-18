import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { ShoppingBag, X } from 'lucide-react'
import { useCart } from '../context/CartContext'
import CartItem from './CartItem'
import { formatCurrency } from '../utils/formatCurrency'
import EmptyState from './common/EmptyState'

export default function CartDrawer() {
  const { items, totals, drawerOpen, setDrawerOpen } = useCart()

  useEffect(() => {
    if (!drawerOpen) return
    const onKey = (e) => e.key === 'Escape' && setDrawerOpen(false)
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [drawerOpen, setDrawerOpen])

  if (!drawerOpen) return null

  return (
    <div className="fixed inset-0 z-[65]">
      <button
        type="button"
        className="absolute inset-0 bg-ink/45 animate-fade-in"
        onClick={() => setDrawerOpen(false)}
        aria-label="Close cart"
      />
      <aside className="absolute inset-y-0 right-0 flex w-full max-w-md flex-col bg-cream shadow-2xl animate-slide-in-right">
        <div className="flex items-center justify-between border-b border-stone px-5 py-4">
          <div>
            <h2 className="font-display text-2xl text-ink">Your cart</h2>
            <p className="text-xs text-muted">{totals.count} item{totals.count === 1 ? '' : 's'}</p>
          </div>
          <button type="button" onClick={() => setDrawerOpen(false)} className="rounded-full p-2 hover:bg-sand" aria-label="Close">
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5">
          {items.length === 0 ? (
            <EmptyState
              icon={ShoppingBag}
              title="Cart is empty"
              body="Add a chulha, cooker or spare part to get started."
              action={
                <button
                  type="button"
                  onClick={() => setDrawerOpen(false)}
                  className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream"
                >
                  Continue shopping
                </button>
              }
            />
          ) : (
            items.map((item) => <CartItem key={item.id} item={item} compact />)
          )}
        </div>

        {items.length > 0 && (
          <div className="border-t border-stone px-5 py-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted">Subtotal</span>
              <span className="text-lg font-semibold">{formatCurrency(totals.subtotal)}</span>
            </div>
            <p className="mt-1 text-xs text-muted">Shipping calculated at checkout.</p>
            <div className="mt-4 grid grid-cols-2 gap-2">
              <Link
                to="/cart"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full border border-stone py-3 text-center text-sm font-semibold"
              >
                View cart
              </Link>
              <Link
                to="/checkout"
                onClick={() => setDrawerOpen(false)}
                className="rounded-full bg-copper py-3 text-center text-sm font-semibold text-white"
              >
                Checkout
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  )
}
