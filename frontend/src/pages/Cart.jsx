import { Link } from 'react-router-dom'
import { ShoppingBag } from 'lucide-react'
import CartItem from '../components/CartItem'
import CartSummary from '../components/cart/CartSummary'
import EmptyState from '../components/common/EmptyState'
import { useCart } from '../context/CartContext'
import WhatsAppButton from '../components/WhatsAppButton'

export default function Cart() {
  const { items, clearCart, totals } = useCart()

  if (!items.length) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Your cart is empty"
          body="Browse the shop and add a stove, cooker or spare part."
          action={
            <Link to="/shop" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream">
              Start shopping
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex items-end justify-between">
        <div>
          <h1 className="font-display text-4xl text-ink">Cart</h1>
          <p className="mt-1 text-sm text-muted">{totals.count} item{totals.count === 1 ? '' : 's'}</p>
        </div>
        <button type="button" onClick={clearCart} className="text-sm text-muted hover:text-rose">
          Clear cart
        </button>
      </div>
      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_320px]">
        <div className="rounded-2xl border border-stone bg-white px-4">
          {items.map((item) => (
            <CartItem key={item.id} item={item} />
          ))}
        </div>
        <CartSummary
          extra={
            <div className="mt-3">
              <WhatsAppButton variant="inline" items={items} totals={totals} className="w-full" label="Order this cart on WhatsApp" />
            </div>
          }
        />
      </div>
    </div>
  )
}
