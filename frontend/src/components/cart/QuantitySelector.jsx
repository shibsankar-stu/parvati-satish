import { Minus, Plus } from 'lucide-react'

export default function QuantitySelector({ value, min = 1, max = 99, onChange, size = 'md' }) {
  const dim = size === 'sm' ? 'h-8 w-8' : 'h-10 w-10'
  const wrap = size === 'sm' ? 'h-8' : 'h-10'

  return (
    <div className={`inline-flex items-center rounded-full border border-stone ${wrap}`}>
      <button
        type="button"
        className={`grid ${dim} place-items-center text-ink disabled:opacity-30`}
        onClick={() => onChange(Math.max(min, value - 1))}
        disabled={value <= min}
        aria-label="Decrease quantity"
      >
        <Minus className="h-3.5 w-3.5" />
      </button>
      <span className="min-w-7 text-center text-sm font-medium">{value}</span>
      <button
        type="button"
        className={`grid ${dim} place-items-center text-ink disabled:opacity-30`}
        onClick={() => onChange(Math.min(max, value + 1))}
        disabled={value >= max}
        aria-label="Increase quantity"
      >
        <Plus className="h-3.5 w-3.5" />
      </button>
    </div>
  )
}
