import { useState } from 'react'
import { Eye, Heart, ShoppingBag } from 'lucide-react'
import { Link, useNavigate } from 'react-router-dom'
import Rating from './common/Rating'
import Badge from './common/Badge'
import ImageWithFallback from './common/ImageWithFallback'
import QuickView from './QuickView'
import { formatCurrency, discountPercent } from '../utils/formatCurrency'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'

export default function ProductCard({ product }) {
  const [quick, setQuick] = useState(false)
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const navigate = useNavigate()
  const off = discountPercent(product.originalPrice, product.price)
  const out = product.stock <= 0
  const low = product.stock > 0 && product.stock < 6
  const wished = has(product.id)

  const buyNow = () => {
    if (out) return
    addItem(product, 1)
    navigate('/checkout')
  }

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-stone bg-white transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-ink/5">
      <div className="relative aspect-[4/3] overflow-hidden bg-sand">
        <Link to={`/product/${product.id}`} className="block h-full">
          <ImageWithFallback
            src={product.images?.[0]}
            alt={product.name}
            className="product-image h-full w-full object-cover"
          />
        </Link>
        <div className="absolute left-3 top-3 flex flex-col gap-1.5">
          {off > 0 && <Badge tone="sale">{off}% off</Badge>}
          {product.isNew && <Badge tone="new">New</Badge>}
          {out && <Badge tone="out">Sold out</Badge>}
          {!out && low && <Badge tone="low">Only {product.stock} left</Badge>}
        </div>
        <button
          type="button"
          onClick={() => toggle(product)}
          className={`absolute right-3 top-3 grid h-9 w-9 place-items-center rounded-full bg-white/90 shadow-sm transition ${
            wished ? 'text-rose' : 'text-ink hover:text-copper'
          }`}
          aria-label={wished ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart className={`h-4 w-4 ${wished ? 'fill-current' : ''}`} />
        </button>
        <button
          type="button"
          onClick={() => setQuick(true)}
          className="absolute bottom-3 left-1/2 hidden -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/95 px-3 py-1.5 text-[11px] font-semibold text-ink shadow-sm md:flex md:opacity-0 md:transition md:group-hover:opacity-100"
        >
          <Eye className="h-3.5 w-3.5" /> Quick view
        </button>
      </div>

      <div className="flex flex-1 flex-col p-4">
        <p className="text-[11px] font-medium uppercase tracking-wider text-muted">{product.category}</p>
        <Link to={`/product/${product.id}`} className="mt-1 line-clamp-2 font-medium leading-snug text-ink hover:text-copper">
          {product.name}
        </Link>
        <div className="mt-2">
          <Rating value={product.rating} count={product.reviewCount} />
        </div>
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-base font-semibold text-ink">{formatCurrency(product.price)}</span>
          {product.originalPrice > product.price && (
            <span className="text-sm text-muted line-through">{formatCurrency(product.originalPrice)}</span>
          )}
        </div>

        <div className="mt-4 flex gap-2">
          <button
            type="button"
            disabled={out}
            onClick={() => addItem(product, 1)}
            className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-ink px-3 py-2.5 text-xs font-semibold text-cream transition hover:bg-ink-soft disabled:cursor-not-allowed disabled:opacity-40"
          >
            <ShoppingBag className="h-3.5 w-3.5" />
            Add
          </button>
          <button
            type="button"
            disabled={out}
            onClick={buyNow}
            className="flex-1 rounded-full border border-stone px-3 py-2.5 text-xs font-semibold text-ink transition hover:border-copper hover:text-copper disabled:opacity-40"
          >
            Buy now
          </button>
        </div>
      </div>
      {quick && <QuickView product={product} onClose={() => setQuick(false)} />}
    </article>
  )
}
