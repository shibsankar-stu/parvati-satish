import { Star } from 'lucide-react'

export default function Rating({ value = 0, count, size = 'sm', showValue = true }) {
  const full = Math.floor(value)
  const half = value - full >= 0.4
  const px = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5'

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center gap-0.5" aria-label={`${value} out of 5 stars`}>
        {Array.from({ length: 5 }).map((_, i) => {
          const filled = i < full || (i === full && half)
          return (
            <Star
              key={i}
              className={`${px} ${filled ? 'fill-brass text-brass' : 'fill-stone text-stone'}`}
            />
          )
        })}
      </div>
      {showValue && (
        <span className="text-xs text-muted">
          {value.toFixed(1)}
          {typeof count === 'number' && <span className="text-muted/80"> ({count})</span>}
        </span>
      )}
    </div>
  )
}
