import { useState } from 'react'
import { Mail, MapPin, Phone } from 'lucide-react'
import { BUSINESS } from '../config'
import { validateContact } from '../utils/validators'
import { useToast } from '../context/ToastContext'
import { openWhatsAppChat } from '../utils/whatsapp'
import { aboutKitchen } from '../assets/media'

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', message: '' })
  const [errors, setErrors] = useState({})
  const toast = useToast()

  const submit = (e) => {
    e.preventDefault()
    const next = validateContact(form)
    setErrors(next)
    if (Object.keys(next).length) return
    toast.success('Message received. We will reply during shop hours.')
    setForm({ name: '', email: '', phone: '', message: '' })
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-copper">Visit or write</p>
      <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Contact</h1>
      <div className="mt-10 grid gap-10 lg:grid-cols-2">
        <div>
          <div className="space-y-5 text-sm">
            <p className="flex gap-3">
              <MapPin className="h-5 w-5 text-copper" />
              <span>
                {BUSINESS.address}
                <br />
                {BUSINESS.city}, {BUSINESS.state} {BUSINESS.pincode}
              </span>
            </p>
            <p className="flex gap-3">
              <Phone className="h-5 w-5 text-copper" />
              <a href={`tel:${BUSINESS.phoneRaw}`}>{BUSINESS.phone}</a>
            </p>
            <p className="flex gap-3">
              <Mail className="h-5 w-5 text-copper" />
              <a href={`mailto:${BUSINESS.email}`}>{BUSINESS.email}</a>
            </p>
            <p className="text-muted">{BUSINESS.hours}</p>
          </div>
          <button
            type="button"
            onClick={() => openWhatsAppChat()}
            className="mt-6 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-semibold text-white"
          >
            Message on WhatsApp
          </button>
          <div className="mt-8 overflow-hidden rounded-3xl bg-sand">
            <img
              src={aboutKitchen}
              alt="Kitchen showroom mood"
              className="h-64 w-full object-cover"
            />
          </div>
        </div>
        <form onSubmit={submit} className="space-y-4 rounded-3xl border border-stone bg-white p-6">
          <h2 className="font-display text-2xl">Send a note</h2>
          {[
            ['name', 'Name'],
            ['email', 'Email'],
            ['phone', 'Phone'],
          ].map(([k, l]) => (
            <label key={k} className="block text-sm">
              <span className="mb-1.5 block font-medium">{l}</span>
              <input
                className="w-full rounded-xl border border-stone px-3 py-2.5"
                value={form[k]}
                onChange={(e) => setForm({ ...form, [k]: e.target.value })}
              />
              {errors[k] && <span className="text-xs text-rose">{errors[k]}</span>}
            </label>
          ))}
          <label className="block text-sm">
            <span className="mb-1.5 block font-medium">Message</span>
            <textarea
              rows={5}
              className="w-full rounded-xl border border-stone px-3 py-2.5"
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
            />
            {errors.message && <span className="text-xs text-rose">{errors.message}</span>}
          </label>
          <button type="submit" className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream">
            Send message
          </button>
        </form>
      </div>
    </div>
  )
}
