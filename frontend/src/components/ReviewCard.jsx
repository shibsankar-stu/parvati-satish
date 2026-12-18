import Rating from './common/Rating'

export default function ReviewCard({ review }) {
  const initials = review.name
    .split(' ')
    .map((p) => p[0])
    .slice(0, 2)
    .join('')

  return (
    <article className="rounded-2xl border border-stone bg-white p-5">
      <div className="flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-sand font-display text-lg text-copper">
            {initials}
          </span>
          <div>
            <p className="font-medium text-ink">{review.name}</p>
            <p className="text-xs text-muted">{review.city || review.role}</p>
          </div>
        </div>
        <Rating value={review.rating} showValue={false} />
      </div>
      {review.title && <h4 className="mt-3 text-sm font-semibold text-ink">{review.title}</h4>}
      <p className="mt-2 text-sm leading-relaxed text-ink-soft">“{review.quote || review.body}”</p>
    </article>
  )
}
