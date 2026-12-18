import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Legend,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { useOrders } from '../context/OrderContext'
import { formatCurrency } from '../utils/formatCurrency'

const COLORS = ['#C05621', '#C9A227', '#3F6B50', '#7C2D12', '#78716C', '#DD6B20']

export default function Analytics() {
  const { orders } = useOrders()
  const paid = orders.filter((o) => o.status !== 'cancelled')

  const statusData = Object.entries(
    orders.reduce((acc, o) => {
      acc[o.status] = (acc[o.status] || 0) + 1
      return acc
    }, {})
  ).map(([name, value]) => ({ name, value }))

  const productMap = {}
  paid.forEach((o) => {
    o.items.forEach((i) => {
      productMap[i.name] = (productMap[i.name] || 0) + i.quantity
    })
  })
  const bestsellers = Object.entries(productMap)
    .map(([name, qty]) => ({ name: name.length > 22 ? `${name.slice(0, 22)}…` : name, qty }))
    .sort((a, b) => b.qty - a.qty)
    .slice(0, 6)

  const revenue = paid.reduce((s, o) => s + o.totals.total, 0)
  const avg = paid.length ? Math.round(revenue / paid.length) : 0

  const timeline = {}
  paid.forEach((o) => {
    const key = new Date(o.createdAt).toLocaleDateString('en-IN', { day: '2-digit', month: 'short' })
    timeline[key] = (timeline[key] || 0) + o.totals.total
  })
  const line = Object.entries(timeline).map(([name, total]) => ({ name, total }))

  return (
    <div>
      <h1 className="font-display text-3xl">Analytics</h1>
      <div className="mt-5 grid gap-3 sm:grid-cols-3">
        <div className="rounded-2xl border border-stone bg-white p-4">
          <p className="text-xs uppercase tracking-wider text-muted">Revenue</p>
          <p className="mt-1 font-display text-3xl">{formatCurrency(revenue)}</p>
        </div>
        <div className="rounded-2xl border border-stone bg-white p-4">
          <p className="text-xs uppercase tracking-wider text-muted">Avg. order</p>
          <p className="mt-1 font-display text-3xl">{formatCurrency(avg)}</p>
        </div>
        <div className="rounded-2xl border border-stone bg-white p-4">
          <p className="text-xs uppercase tracking-wider text-muted">Fulfilled orders</p>
          <p className="mt-1 font-display text-3xl">{paid.length}</p>
        </div>
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-2">
        <div className="rounded-2xl border border-stone bg-white p-4">
          <h2 className="text-sm font-semibold">Revenue over time</h2>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={line}>
                <CartesianGrid stroke="#E8DCCF" vertical={false} />
                <XAxis dataKey="name" tick={{ fontSize: 11 }} />
                <YAxis tick={{ fontSize: 11 }} />
                <Tooltip formatter={(v) => formatCurrency(v)} />
                <Line type="monotone" dataKey="total" stroke="#C05621" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-stone bg-white p-4">
          <h2 className="text-sm font-semibold">Orders by status</h2>
          <div className="mt-3 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" innerRadius={50} outerRadius={80}>
                  {statusData.map((_, i) => (
                    <Cell key={i} fill={COLORS[i % COLORS.length]} />
                  ))}
                </Pie>
                <Legend />
                <Tooltip />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-stone bg-white p-4 xl:col-span-2">
          <h2 className="text-sm font-semibold">Best-selling products</h2>
          <div className="mt-3 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={bestsellers} layout="vertical" margin={{ left: 24 }}>
                <CartesianGrid stroke="#E8DCCF" horizontal={false} />
                <XAxis type="number" tick={{ fontSize: 11 }} />
                <YAxis type="category" dataKey="name" width={140} tick={{ fontSize: 11 }} />
                <Tooltip />
                <Bar dataKey="qty" fill="#9A3412" radius={[0, 6, 6, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  )
}
