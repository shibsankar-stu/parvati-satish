import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Logo from '../components/common/Logo'
import { useAuth } from '../context/AuthContext'
import { useToast } from '../context/ToastContext'

export default function AdminLogin() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const { login } = useAuth()
  const toast = useToast()
  const navigate = useNavigate()

  const submit = async (e) => {
    e.preventDefault()
    const res = await login(email, password)
    if (!res.ok) {
      toast.error(res.error)
      return
    }
    if (res.user.role !== 'admin') {
      toast.error('This account is not staff.')
      return
    }
    navigate('/admin/dashboard')
  }

  return (
    <div className="grid min-h-screen place-items-center bg-[#16110d] px-4">
      <form onSubmit={submit} className="w-full max-w-md rounded-3xl bg-cream p-8 text-ink">
        <Logo />
        <h1 className="mt-6 font-display text-3xl">Staff login</h1>
        <p className="mt-1 text-sm text-muted">Protected console for Parvati Enterprise.</p>
        <label className="mt-6 block text-sm">
          <span className="mb-1.5 block font-medium">Email</span>
          <input className="w-full rounded-xl border border-stone px-3 py-2.5" value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="mt-3 block text-sm">
          <span className="mb-1.5 block font-medium">Password</span>
          <input type="password" className="w-full rounded-xl border border-stone px-3 py-2.5" value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        <button type="submit" className="mt-6 w-full rounded-full bg-ink py-3 text-sm font-semibold text-cream">
          Enter dashboard
        </button>

      </form>
    </div>
  )
}
