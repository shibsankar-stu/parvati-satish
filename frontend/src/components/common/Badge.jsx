const styles = {
  sale: 'bg-copper text-white',
  new: 'bg-ink text-cream',
  stock: 'bg-forest/10 text-forest',
  low: 'bg-amber-100 text-amber-900',
  out: 'bg-rose/10 text-rose',
  pending: 'bg-amber-100 text-amber-900',
  confirmed: 'bg-sky-100 text-sky-900',
  packed: 'bg-indigo-100 text-indigo-900',
  shipped: 'bg-copper/10 text-copper-dark',
  delivered: 'bg-forest/10 text-forest',
  cancelled: 'bg-rose/10 text-rose',
}

export default function Badge({ children, tone = 'sale', className = '' }) {
  return (
    <span
      className={`inline-flex items-center rounded-full px-2 py-0.5 text-[10px] font-semibold uppercase tracking-wider ${styles[tone] || styles.sale} ${className}`}
    >
      {children}
    </span>
  )
}
