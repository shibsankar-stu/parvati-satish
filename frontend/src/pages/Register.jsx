import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'
import { validateRegister } from '../utils/validators'

export default function Register() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', password: '', confirm: '' })
  const [errors, setErrors] = useState({})
  const { register } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    const next = validateRegister(form)
    setErrors(next)
    if (Object.keys(next).length) return
    const res = await register(form)
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    toast.success('Account created. Welcome to Parvati Enterprise.')
    navigate('/account')
  }

  const field = (key, label, type = 'text') => (
    <label className="block text-sm">
      <span className="mb-1.5 block font-medium">{label}</span>
      <input
        type={type}
        className="w-full rounded-xl border border-stone px-3 py-2.5"
        value={form[key]}
        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
      />
      {errors[key] && <span className="text-xs text-rose">{errors[key]}</span>}
    </label>
  )

  return (
    <div className="mx-auto max-w-md px-4 py-14">
      <h1 className="font-display text-4xl">Create account</h1>
      <p className="mt-2 text-sm text-muted">Save addresses, track orders, and reorder spare parts in a tap.</p>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-3xl border border-stone bg-white p-6">
        {field('name', 'Full name')}
        {field('email', 'Email', 'email')}
        {field('phone', 'Mobile (optional)', 'tel')}
        {field('password', 'Password', 'password')}
        {field('confirm', 'Confirm password', 'password')}
        <button type="submit" className="w-full rounded-full bg-ink py-3 text-sm font-semibold text-cream">
          Register
        </button>
      </form>
      <p className="mt-4 text-center text-sm text-muted">
        Already have an account?{' '}
        <Link to="/login" className="font-semibold text-copper">
          Sign in
        </Link>
      </p>
    </div>
  )
}
