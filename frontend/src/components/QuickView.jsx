import { Link } from 'react-router-dom'
import { X } from 'lucide-react'
import Rating from './common/Rating'
import Badge from './common/Badge'
import ImageWithFallback from './common/ImageWithFallback'
import { formatCurrency, discountPercent } from '../utils/formatCurrency'
import { useCart } from '../context/CartContext'

export default function QuickView({ product, onClose }) {
  const { addItem } = useCart()
  if (!product) return null
  const off = discountPercent(product.originalPrice, product.price)
  const out = product.stock <= 0

  return (
    <div className="fixed inset-0 z-[70] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button type="button" className="absolute inset-0 bg-ink/50 animate-fade-in" onClick={onClose} aria-label="Close quick view" />
      <div className="relative z-10 grid w-full max-w-2xl overflow-hidden rounded-t-3xl bg-cream shadow-2xl animate-fade-up sm:grid-cols-2 sm:rounded-3xl">
        <div className="aspect-square bg-sand sm:aspect-auto">
          <ImageWithFallback src={product.images?.[0]} alt={product.name} className="h-full w-full object-cover" />
        </div>
        <div className="p-5">
          <div className="flex items-start justify-between gap-3">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-copper">{product.category}</p>
            <button type="button" onClick={onClose} className="rounded-full p-1 hover:bg-sand" aria-label="Close">
              <X className="h-4 w-4" />
            </button>
          </div>
          <h3 className="mt-1 font-display text-2xl text-ink">{product.name}</h3>
          <div className="mt-2">
            <Rating value={product.rating} count={product.reviewCount} />
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="text-xl font-semibold">{formatCurrency(product.price)}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-sm text-muted line-through">{formatCurrency(product.originalPrice)}</span>
                <Badge>{off}% off</Badge>
              </>
            )}
          </div>
          <p className="mt-3 line-clamp-3 text-sm text-ink-soft">{product.description}</p>
          <div className="mt-5 flex gap-2">
            <button
              type="button"
              disabled={out}
              onClick={() => addItem(product, 1)}
              className="flex-1 rounded-full bg-ink py-2.5 text-sm font-semibold text-cream disabled:opacity-40"
            >
              {out ? 'Sold out' : 'Add to cart'}
            </button>
            <Link
              to={`/product/${product.id}`}
              onClick={onClose}
              className="flex-1 rounded-full border border-stone py-2.5 text-center text-sm font-semibold"
            >
              Full details
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
