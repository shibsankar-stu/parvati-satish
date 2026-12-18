import { useMemo, useState } from 'react'
import { useOrders } from '../context/OrderContext'
import { formatCurrency, formatDate } from '../utils/formatCurrency'

export default function AdminCustomers() {
  const { customers } = useOrders()
  const [q, setQ] = useState('')
  const list = useMemo(
    () =>
      customers.filter((c) =>
        [c.name, c.email, c.phone, c.city].join(' ').toLowerCase().includes(q.toLowerCase())
      ),
    [customers, q]
  )

  return (
    <div>
      <h1 className="font-display text-3xl">Customers</h1>
      <input
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Search name, phone, city"
        className="mt-5 w-full max-w-sm rounded-full border border-stone bg-white px-4 py-2.5 text-sm"
      />
      <div className="mt-4 overflow-x-auto rounded-2xl border border-stone bg-white">
        <table className="min-w-full text-left text-sm">
          <thead className="bg-sand text-muted">
            <tr>
              <th className="px-4 py-3 font-medium">Name</th>
              <th className="px-4 py-3 font-medium">Contact</th>
              <th className="px-4 py-3 font-medium">City</th>
              <th className="px-4 py-3 font-medium">Orders</th>
              <th className="px-4 py-3 font-medium">Spent</th>
              <th className="px-4 py-3 font-medium">Joined</th>
            </tr>
          </thead>
          <tbody>
            {list.map((c) => (
              <tr key={c.id} className="border-t border-stone">
                <td className="px-4 py-3 font-medium">{c.name}</td>
                <td className="px-4 py-3">
                  {c.phone}
                  <p className="text-xs text-muted">{c.email}</p>
                </td>
                <td className="px-4 py-3">{c.city}</td>
                <td className="px-4 py-3">{c.orders}</td>
                <td className="px-4 py-3">{formatCurrency(c.spent)}</td>
                <td className="px-4 py-3 text-muted">{formatDate(c.joined)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
