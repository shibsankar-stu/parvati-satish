import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useOrders } from '../context/OrderContext'
import { useToast } from '../context/ToastContext'
import { INDIAN_STATES } from '../config'
import { formatCurrency } from '../utils/formatCurrency'
import { validateCheckout } from '../utils/validators'
import { openWhatsApp, buildCartOrderMessage } from '../utils/whatsapp'
import EmptyState from '../components/common/EmptyState'
import { ShoppingBag } from 'lucide-react'

const empty = {
  name: '',
  phone: '',
  email: '',
  address: '',
  city: '',
  state: 'West Bengal',
  pincode: '',
  note: '',
}

const Field = ({ id, label, error, children }) => (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium text-ink-soft">{label}</span>
      {children}
      {error && <span className="mt-1 block text-xs text-rose">{error}</span>}
    </label>
  )


export default function Checkout() {
  const { items, totals, clearCart } = useCart()
  const { user } = useAuth()
  const { placeOrder } = useOrders()
  const toast = useToast()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    ...empty,
    name: user?.name || '',
    phone: user?.phone || '',
    email: user?.email || '',
    address: user?.address || '',
    city: user?.city || '',
    state: user?.state || 'West Bengal',
    pincode: user?.pincode || '',
  })
  const [errors, setErrors] = useState({})
  const [payment, setPayment] = useState('cod')
  const [submitting, setSubmitting] = useState(false)

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }))

  const submit = async (mode) => {
    if (submitting) return
    const nextErrors = validateCheckout(form)
    setErrors(nextErrors)
    if (Object.keys(nextErrors).length) { toast.error('Please fix the highlighted fields.'); return }
    setSubmitting(true)
    try {
      const order = await placeOrder({ customer: form, items, payment: mode === 'whatsapp' ? 'whatsapp' : 'cod', note: form.note })
      if (mode === 'whatsapp') openWhatsApp(buildCartOrderMessage({ items: order.items, customer: form, totals: order.totals }))
      clearCart()
      toast.success(mode === 'whatsapp' ? 'Order saved. Please send the WhatsApp message.' : 'Order saved. We will confirm shortly.')
      navigate(`/order/${order.id}`, { state: { order } })
    } catch (error) { toast.error(error.message || 'Could not place order.') }
    finally { setSubmitting(false) }
  }

  if (!items.length) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-16">
        <EmptyState
          icon={ShoppingBag}
          title="Nothing to check out"
          body="Add products to your cart first."
          action={
            <Link to="/shop" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream">
              Browse shop
            </Link>
          }
        />
      </div>
    )
  }


  const inputCls = (err) =>
    `w-full rounded-xl border bg-white px-3 py-2.5 text-sm outline-none ${
      err ? 'border-rose' : 'border-stone focus:border-copper'
    }`

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <h1 className="font-display text-4xl text-ink">Checkout</h1>
      <p className="mt-1 text-sm text-muted">Orders are saved to the store. Online payments are not available yet.</p>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_340px]">
        <form className="space-y-4 rounded-2xl border border-stone bg-white p-5" onSubmit={(e) => e.preventDefault()}>
          <h2 className="font-display text-2xl">Delivery details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="name" label="Full name" error={errors.name}>
              <input className={inputCls(errors.name)} value={form.name} onChange={set('name')} autoComplete="name" />
            </Field>
            <Field id="phone" label="Phone" error={errors.phone}>
              <input className={inputCls(errors.phone)} value={form.phone} onChange={set('phone')} inputMode="numeric" autoComplete="tel" />
            </Field>
            <Field id="email" label="Email (optional)" error={errors.email}>
              <input className={inputCls(errors.email)} value={form.email} onChange={set('email')} type="email" autoComplete="email" />
            </Field>
            <Field id="pincode" label="PIN code" error={errors.pincode}>
              <input className={inputCls(errors.pincode)} value={form.pincode} onChange={set('pincode')} inputMode="numeric" />
            </Field>
          </div>
          <Field id="address" label="Address" error={errors.address}>
            <textarea className={inputCls(errors.address)} rows={3} value={form.address} onChange={set('address')} />
          </Field>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field id="city" label="City" error={errors.city}>
              <input className={inputCls(errors.city)} value={form.city} onChange={set('city')} />
            </Field>
            <Field id="state" label="State" error={errors.state}>
              <select className={inputCls(errors.state)} value={form.state} onChange={set('state')}>
                {INDIAN_STATES.map((s) => (
                  <option key={s}>{s}</option>
                ))}
              </select>
            </Field>
          </div>
          <Field id="note" label="Order note">
            <input className={inputCls()} value={form.note} onChange={set('note')} placeholder="Landmark, preferred time…" />
          </Field>

          <div>
            <p className="mb-2 text-sm font-medium">Payment</p>
            <div className="grid gap-2 sm:grid-cols-3">
              {[
                { id: 'cod', label: 'Cash on delivery' },
              ].map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setPayment(p.id)}
                  className={`rounded-xl border px-3 py-3 text-left text-sm ${
                    payment === p.id ? 'border-copper bg-sand' : 'border-stone'
                  }`}
                >
                  {p.label}
                </button>
              ))}
            </div>
          </div>
        </form>

        <aside className="h-fit rounded-2xl border border-stone bg-white p-5">
          <h2 className="font-display text-2xl">Order summary</h2>
          <ul className="mt-4 divide-y divide-stone text-sm">
            {items.map((i) => (
              <li key={i.id} className="flex justify-between gap-3 py-2">
                <span className="min-w-0">
                  <span className="line-clamp-1 font-medium">{i.name}</span>
                  <span className="text-xs text-muted">× {i.quantity}</span>
                </span>
                <span>{formatCurrency(i.price * i.quantity)}</span>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-1 text-sm">
            <div className="flex justify-between text-muted">
              <dt>Subtotal</dt>
              <dd>{formatCurrency(totals.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-muted">
              <dt>Shipping</dt>
              <dd>{totals.shipping === 0 ? 'Free' : formatCurrency(totals.shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-stone pt-2 text-base font-semibold">
              <dt>Total</dt>
              <dd>{formatCurrency(totals.total)}</dd>
            </div>
          </dl>
          <button
            type="button"
            disabled={submitting}
            onClick={() => submit('place')}
            className="mt-5 w-full rounded-full bg-copper py-3 text-sm font-semibold text-white disabled:opacity-60"
          >
            {submitting ? 'Placing order…' : 'Place order'}
          </button>
          <button
            type="button"
            disabled={submitting}
            onClick={() => submit('whatsapp')}
            className="mt-2 w-full rounded-full bg-[#25D366] py-3 text-sm font-semibold text-white"
          >
            Order on WhatsApp
          </button>
        </aside>
      </div>
    </div>
  )
}
