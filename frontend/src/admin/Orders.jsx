import { useMemo, useState } from 'react'
import { useOrders } from '../context/OrderContext'
import { formatCurrency, formatDateTime } from '../utils/formatCurrency'
import Badge from '../components/common/Badge'
import Modal from '../components/common/Modal'
import { ORDER_STATUSES } from '../data/orders'
import { useToast } from '../context/ToastContext'

export default function AdminOrders() {
  const { orders, updateStatus } = useOrders()
  const [status, setStatus] = useState('all')
  const [active, setActive] = useState(null)
  const toast = useToast()

  const list = useMemo(
    () => (status === 'all' ? orders : orders.filter((o) => o.status === status)),
    [orders, status]
  )

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="font-display text-3xl">Orders</h1>
          <p className="text-sm text-muted">{list.length} shown</p>
        </div>
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="rounded-full border border-stone bg-white px-3 py-2 text-sm"
        >
          <option value="all">All statuses</option>
          {ORDER_STATUSES.map((s) => (
            <option key={s} value={s}>
              {s}
            </option>
          ))}
        </select>
      </div>
      <div className="mt-5 overflow-x-auto rounded-2xl border border-stone bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-sand text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Order</th>
              <th className="px-4 py-3 font-medium">Customer</th>
              <th className="px-4 py-3 font-medium">Total</th>
              <th className="px-4 py-3 font-medium">Status</th>
              <th className="px-4 py-3 font-medium">Placed</th>
            </tr>
          </thead>
          <tbody>
            {list.map((o) => (
              <tr key={o.id} className="cursor-pointer border-t border-stone hover:bg-sand/50" onClick={() => setActive(o)}>
                <td className="px-4 py-3 font-medium">{o.id}</td>
                <td className="px-4 py-3">
                  {o.customer.name}
                  <p className="text-xs text-muted">{o.customer.phone}</p>
                </td>
                <td className="px-4 py-3">{formatCurrency(o.totals.total)}</td>
                <td className="px-4 py-3">
                  <Badge tone={o.status}>{o.status}</Badge>
                </td>
                <td className="px-4 py-3 text-muted">{formatDateTime(o.createdAt)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <Modal open={Boolean(active)} onClose={() => setActive(null)} title={active ? `Order ${active.id}` : ''}>
        {active && (
          <div className="space-y-4 text-sm">
            <div>
              <p className="font-semibold">{active.customer.name}</p>
              <p className="text-muted">
                {active.customer.phone} · {active.customer.email || 'no email'}
              </p>
              <p className="mt-1 text-muted">
                {active.customer.address}, {active.customer.city}, {active.customer.state} {active.customer.pincode}
              </p>
            </div>
            <ul className="divide-y divide-stone">
              {active.items.map((i) => (
                <li key={i.id} className="flex justify-between py-2">
                  <span>
                    {i.name} × {i.quantity}
                  </span>
                  <span>{formatCurrency(i.price * i.quantity)}</span>
                </li>
              ))}
            </ul>
            <p className="text-right font-semibold">Total {formatCurrency(active.totals.total)}</p>
            <label className="block">
              Update status
              <select
                className="mt-1 w-full rounded-xl border border-stone px-3 py-2"
                value={active.status}
                onChange={async (e) => {
                  const status = e.target.value
                  try { await updateStatus(active.id, status); setActive({ ...active, status }); toast.success('Order status updated') } catch (error) { toast.error(error.message) }
                }}
              >
                {ORDER_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </label>
          </div>
        )}
      </Modal>
    </div>
  )
}
