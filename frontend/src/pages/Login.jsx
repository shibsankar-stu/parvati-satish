import { useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { validateLogin } from '../utils/validators'

export default function Login() {
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})
  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()
  const location = useLocation()
  const from = location.state?.from || '/account'

  const submit = async (e) => {
    e.preventDefault()
    const next = validateLogin(form)
    setErrors(next)
    if (Object.keys(next).length) return
    const res = await login(form.email, form.password)
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    toast.success(`Welcome back, ${res.user.name.split(' ')[0]}`)
    navigate(res.user.role === 'admin' ? '/admin/dashboard' : from, { replace: true })
  }

  return (
    <div className="mx-auto grid min-h-[70vh] max-w-6xl items-center gap-0 px-4 py-12 sm:px-6 lg:grid-cols-2">
      <div className="hidden overflow-hidden rounded-l-3xl lg:block">
        <img
          src="https://images.unsplash.com/photo-1556909212-d5b604d0c90d?auto=format&fit=crop&w=1000&q=80"
          alt=""
          className="h-full min-h-[520px] w-full object-cover"
        />
      </div>
      <div className="rounded-3xl border border-stone bg-white p-8 lg:rounded-l-none">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-copper">Account</p>
        <h1 className="mt-2 font-display text-4xl">Welcome back</h1>
        <p className="mt-2 text-sm text-muted">Sign in to track orders and save your address.</p>
        <form onSubmit={submit} className="mt-8 space-y-4">
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Email</span>
            <input
              type="email"
              className="w-full rounded-xl border border-stone px-3 py-2.5"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
            {errors.email && <span className="text-xs text-rose">{errors.email}</span>}
          </label>
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Password</span>
            <input
              type="password"
              className="w-full rounded-xl border border-stone px-3 py-2.5"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
            />
            {errors.password && <span className="text-xs text-rose">{errors.password}</span>}
          </label>
          <div className="flex justify-end">
            <Link to="/forgot-password" className="text-xs text-copper">
              Forgot password?
            </Link>
          </div>
          <button type="submit" className="w-full rounded-full bg-ink py-3 text-sm font-semibold text-cream">
            Sign in
          </button>
        </form>
        <p className="mt-6 text-sm text-muted">
          New here?{' '}
          <Link to="/register" className="font-semibold text-copper">
            Create an account
          </Link>
        </p>

      </div>
    </div>
  )
}
