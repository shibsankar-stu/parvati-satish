import { Link } from 'react-router-dom'
import { formatCurrency } from '../../utils/formatCurrency'
import { SHIPPING } from '../../config'
import { useCart } from '../../context/CartContext'

export default function CartSummary({ cta = 'Checkout', to = '/checkout', extra }) {
  const { totals } = useCart()
  const remaining = Math.max(0, SHIPPING.freeAbove - totals.subtotal)

  return (
    <aside className="rounded-2xl border border-stone bg-white p-5">
      <h3 className="font-display text-2xl text-ink">Order summary</h3>
      {remaining > 0 && totals.subtotal > 0 && (
        <p className="mt-3 rounded-xl bg-sand px-3 py-2 text-xs text-ink-soft">
          Add {formatCurrency(remaining)} more for free shipping.
        </p>
      )}
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between">
          <dt className="text-muted">Subtotal</dt>
          <dd className="font-medium">{formatCurrency(totals.subtotal)}</dd>
        </div>
        <div className="flex justify-between">
          <dt className="text-muted">Shipping</dt>
          <dd className="font-medium">{totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping)}</dd>
        </div>
        <div className="flex justify-between border-t border-stone pt-3 text-base">
          <dt className="font-semibold">Total</dt>
          <dd className="font-semibold">{formatCurrency(totals.total)}</dd>
        </div>
      </dl>
      <Link
        to={to}
        className={`mt-5 block rounded-full bg-copper py-3 text-center text-sm font-semibold text-white transition hover:bg-copper-light ${
          totals.count === 0 ? 'pointer-events-none opacity-40' : ''
        }`}
      >
        {cta}
      </Link>
      {extra}
    </aside>
  )
}
