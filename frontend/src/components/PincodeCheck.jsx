import { useState } from 'react'
import { isPincode } from '../utils/validators'

const metro = ['700', '711', '110', '400', '560', '600', '500', '380', '411']

export default function PincodeCheck() {
  const [pin, setPin] = useState('')
  const [result, setResult] = useState(null)

  const check = (e) => {
    e.preventDefault()
    if (!isPincode(pin)) {
      setResult({ ok: false, text: 'Enter a valid 6-digit PIN code.' })
      return
    }
    const prefix = pin.slice(0, 3)
    if (pin.startsWith('700') || pin.startsWith('711')) {
      setResult({ ok: true, text: 'Ships tomorrow from Shyambazar. COD available.' })
    } else if (metro.some((p) => prefix === p)) {
      setResult({ ok: true, text: 'Delivers in 2–4 working days. COD available.' })
    } else {
      setResult({ ok: true, text: 'Delivers in 4–6 working days. Prepaid preferred on remote pins.' })
    }
  }

  return (
    <form onSubmit={check} className="rounded-xl border border-stone bg-white p-3">
      <p className="text-xs font-semibold uppercase tracking-wider text-muted">Check delivery</p>
      <div className="mt-2 flex gap-2">
        <input
          value={pin}
          onChange={(e) => setPin(e.target.value.replace(/\D/g, '').slice(0, 6))}
          placeholder="PIN code"
          inputMode="numeric"
          className="h-10 flex-1 rounded-full border border-stone px-3 text-sm"
          aria-label="PIN code"
        />
        <button type="submit" className="h-10 rounded-full bg-ink px-4 text-xs font-semibold text-cream">
          Check
        </button>
      </div>
      {result && (
        <p className={`mt-2 text-xs ${result.ok ? 'text-forest' : 'text-rose'}`}>{result.text}</p>
      )}
    </form>
  )
}
