import { Link, useLocation, useParams } from 'react-router-dom'
import { CheckCircle2 } from 'lucide-react'
import { useOrders } from '../context/OrderContext'
import { formatCurrency, formatDateTime } from '../utils/formatCurrency'
import Badge from '../components/common/Badge'

export default function OrderSuccess() {
  const { id } = useParams()
  const location = useLocation()
  const { orders } = useOrders()
  const order = location.state?.order || orders.find((o) => o.id === id)

  if (!order) {
    return (
      <div className="mx-auto max-w-lg px-4 py-20 text-center">
        <h1 className="font-display text-3xl">Order not found</h1>
        <Link to="/account" className="mt-4 inline-block text-copper">
          View your orders
        </Link>
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-14 sm:px-6">
      <div className="rounded-3xl border border-stone bg-white p-8 text-center">
        <CheckCircle2 className="mx-auto h-12 w-12 text-forest" />
        <h1 className="mt-4 font-display text-4xl text-ink">Order received</h1>
        <p className="mt-2 text-sm text-muted">
          Thank you, {order.customer.name}. Your order #{order.id} is saved and awaits confirmation. {order.payment === 'whatsapp' && 'Please also send the WhatsApp message; opening a draft does not send it.'}
        </p>
        <div className="mt-4 flex items-center justify-center gap-2">
          <Badge tone={order.status}>{order.status}</Badge>
          <span className="text-xs text-muted">{formatDateTime(order.createdAt)}</span>
        </div>
        <ul className="mt-8 divide-y divide-stone text-left text-sm">
          {order.items.map((i) => (
            <li key={i.id} className="flex justify-between py-2">
              <span>
                {i.name} × {i.quantity}
              </span>
              <span>{formatCurrency(i.price * i.quantity)}</span>
            </li>
          ))}
        </ul>
        <p className="mt-4 text-right text-lg font-semibold">Total {formatCurrency(order.totals.total)}</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/shop" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream">
            Continue shopping
          </Link>
          <Link to="/account" className="rounded-full border border-stone px-5 py-2.5 text-sm font-semibold">
            View order history
          </Link>
        </div>
      </div>
    </div>
  )
}
