import { useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrderContext'
import { useWishlist } from '../context/WishlistContext'
import { useCatalog } from '../context/CatalogContext'
import { useToast } from '../context/ToastContext'
import { formatCurrency, formatDate } from '../utils/formatCurrency'
import Badge from '../components/common/Badge'
import ProductGrid from '../components/ProductGrid'
import { INDIAN_STATES } from '../config'

export default function Account() {
  const { user, logout, updateProfile } = useAuth()
  const { ordersForUser } = useOrders()
  const { ids } = useWishlist()
  const { products } = useCatalog()
  const toast = useToast()
  const [params, setParams] = useSearchParams()
  const tab = params.get('tab') || 'orders'
  const [form, setForm] = useState({
    name: user.name,
    phone: user.phone || '',
    address: user.address || '',
    city: user.city || '',
    state: user.state || 'West Bengal',
    pincode: user.pincode || '',
  })

  const orders = useMemo(() => ordersForUser(user), [user, ordersForUser])
  const wished = products.filter((p) => ids.includes(p.id))

  const save = async (e) => {
    e.preventDefault()
    try { await updateProfile(form); toast.success('Profile updated') } catch (error) { toast.error(error.message) }
  }

  const tabs = [
    { id: 'orders', label: 'Orders' },
    { id: 'wishlist', label: 'Wishlist' },
    { id: 'profile', label: 'Profile' },
  ]

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-[0.28em] text-copper">Account</p>
          <h1 className="mt-1 font-display text-4xl">Hello, {user.name.split(' ')[0]}</h1>
          <p className="mt-1 text-sm text-muted">{user.email}</p>
        </div>
        <div className="flex gap-2">
          {user.role === 'admin' && (
            <Link to="/admin/dashboard" className="rounded-full border border-stone px-4 py-2 text-sm font-semibold">
              Admin
            </Link>
          )}
          <button type="button" onClick={logout} className="rounded-full bg-ink px-4 py-2 text-sm font-semibold text-cream">
            Log out
          </button>
        </div>
      </div>

      <div className="mt-8 flex gap-4 border-b border-stone">
        {tabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setParams({ tab: t.id })}
            className={`border-b-2 pb-3 text-sm font-medium ${
              tab === t.id ? 'border-copper text-copper' : 'border-transparent text-muted'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === 'orders' && (
          <div className="overflow-hidden rounded-2xl border border-stone bg-white">
            {orders.length === 0 ? (
              <p className="p-8 text-sm text-muted">
                No orders yet.{' '}
                <Link to="/shop" className="text-copper">
                  Start shopping
                </Link>
              </p>
            ) : (
              <table className="w-full text-left text-sm">
                <thead className="bg-sand text-muted">
                  <tr>
                    <th className="px-4 py-3 font-medium">Order</th>
                    <th className="px-4 py-3 font-medium">Date</th>
                    <th className="hidden px-4 py-3 font-medium sm:table-cell">Items</th>
                    <th className="px-4 py-3 font-medium">Total</th>
                    <th className="px-4 py-3 font-medium">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {orders.map((o) => (
                    <tr key={o.id} className="border-t border-stone">
                      <td className="px-4 py-3 font-medium">
                        <Link to={`/order/${o.id}`} className="hover:text-copper">
                          {o.id}
                        </Link>
                      </td>
                      <td className="px-4 py-3 text-muted">{formatDate(o.createdAt)}</td>
                      <td className="hidden px-4 py-3 sm:table-cell">{o.items.reduce((n, i) => n + i.quantity, 0)}</td>
                      <td className="px-4 py-3">{formatCurrency(o.totals.total)}</td>
                      <td className="px-4 py-3">
                        <Badge tone={o.status}>{o.status}</Badge>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {tab === 'wishlist' && (
          <ProductGrid
            products={wished}
            emptyTitle="Wishlist is empty"
            emptyBody="Tap the heart on any product to save it here."
          />
        )}

        {tab === 'profile' && (
          <form onSubmit={save} className="grid max-w-xl gap-4 rounded-2xl border border-stone bg-white p-6">
            {[
              ['name', 'Full name'],
              ['phone', 'Phone'],
              ['address', 'Address'],
              ['city', 'City'],
              ['pincode', 'PIN code'],
            ].map(([key, label]) => (
              <label key={key} className="text-sm">
                <span className="mb-1.5 block font-medium">{label}</span>
                <input
                  className="w-full rounded-xl border border-stone px-3 py-2.5"
                  value={form[key]}
                  onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                />
              </label>
            ))}
            <label className="text-sm">
              <span className="mb-1.5 block font-medium">State</span>
              <select
                className="w-full rounded-xl border border-stone px-3 py-2.5"
                value={form.state}
                onChange={(e) => setForm({ ...form, state: e.target.value })}
              >
                {INDIAN_STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </label>
            <button type="submit" className="rounded-full bg-ink py-3 text-sm font-semibold text-cream">
              Save profile
            </button>
          </form>
        )}
      </div>
    </div>
  )
}
