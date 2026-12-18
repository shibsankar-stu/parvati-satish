import { useState } from 'react'
import { isEmail } from '../utils/validators'
import { useToast } from '../context/ToastContext'

export default function Newsletter() {
  const [email, setEmail] = useState('')
  const toast = useToast()

  const submit = (e) => {
    e.preventDefault()
    if (!isEmail(email)) {
      toast.error('Please enter a valid email address.')
      return
    }
    toast.success('You are on the list. Festival offers will land in your inbox.')
    setEmail('')
  }

  return (
    <section className="bg-ink text-cream">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-16 sm:px-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brass">The kitchen letter</p>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">
            Offers, restocks and cooking notes — once a month.
          </h2>
          <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone">
            No spam. Just restocks of brass burners, monsoon cooker deals, and the odd recipe from a Kolkata kitchen.
          </p>
        </div>
        <form onSubmit={submit} className="flex flex-col gap-3 sm:flex-row">
          <label className="sr-only" htmlFor="nl-email">
            Email address
          </label>
          <input
            id="nl-email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@email.com"
            className="h-12 flex-1 rounded-full border border-white/15 bg-white/5 px-5 text-sm text-cream placeholder:text-stone focus:border-brass focus:outline-none"
          />
          <button
            type="submit"
            className="h-12 rounded-full bg-copper px-6 text-sm font-semibold text-white transition hover:bg-copper-light"
          >
            Subscribe
          </button>
        </form>
      </div>
    </section>
  )
}
