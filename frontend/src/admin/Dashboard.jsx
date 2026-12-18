import { Link } from 'react-router-dom'
import { AlertTriangle, IndianRupee, Package, ShoppingBag, Users } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useOrders } from '../context/OrderContext'
import { useCatalog } from '../context/CatalogContext'
import { formatCurrency } from '../utils/formatCurrency'
import Badge from '../components/common/Badge'

export default function Dashboard() {
  const { orders, customers } = useOrders()
  const { products } = useCatalog()

  const paid = orders.filter((o) => o.status !== 'cancelled')
  const sales = paid.reduce((s, o) => s + o.totals.total, 0)
  const pending = orders.filter((o) => o.status === 'pending').length
  const lowStock = products.filter((p) => p.stock > 0 && p.stock < 8).length

  const byDay = {}
  paid.forEach((o) => {
    const key = new Date(o.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
    byDay[key] = (byDay[key] || 0) + o.totals.total
  })
  const chart = Object.entries(byDay)
    .slice(-8)
    .map(([name, total]) => ({ name, total }))

  const cards = [
    { label: 'Total sales', value: formatCurrency(sales), icon: IndianRupee, to: '/admin/analytics' },
    { label: 'Orders', value: orders.length, icon: ShoppingBag, to: '/admin/orders' },
    { label: 'Customers', value: customers.length, icon: Users, to: '/admin/customers' },
    { label: 'Products', value: products.length, icon: Package, to: '/admin/products' },
    { label: 'Pending orders', value: pending, icon: ShoppingBag, to: '/admin/orders' },
    { label: 'Low stock', value: lowStock, icon: AlertTriangle, to: '/admin/products' },
  ]

  const recent = [...orders].slice(0, 6)

  return (
    <div>
      <h1 className="font-display text-3xl">Dashboard</h1>
      <p className="mt-1 text-sm text-muted">A live snapshot of the demo store.</p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.label} to={c.to} className="rounded-2xl border border-stone bg-white p-4 transition hover:border-copper">
            <div className="flex items-center justify-between">
              <p className="text-xs uppercase tracking-wider text-muted">{c.label}</p>
              <c.icon className="h-4 w-4 text-copper" />
            </div>
            <p className="mt-2 font-display text-3xl">{c.value}</p>
          </Link>
        ))}
      </div>

      <div className="mt-8 grid gap-6 xl:grid-cols-[1.2fr_0.8fr]">
        <div className="rounded-2xl border border-stone bg-white p-4">
          <h2 className="text-sm font-semibold">Sales</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={chart}>
                <CartesianGrid stroke="#E8DCCF" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Bar dataKey="total" fill="#C05621" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-stone bg-white p-4">
          <h2 className="text-sm font-semibold">Recent orders</h2>
          <ul className="mt-3 divide-y divide-stone text-sm">
            {recent.map((o) => (
              <li key={o.id} className="flex items-center justify-between py-2.5">
                <div>
                  <p className="font-medium">{o.id}</p>
                  <p className="text-xs text-muted">{o.customer.name}</p>
                </div>
                <div className="text-right">
                  <p>{formatCurrency(o.totals.total)}</p>
                  <Badge tone={o.status}>{o.status}</Badge>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  )
}
