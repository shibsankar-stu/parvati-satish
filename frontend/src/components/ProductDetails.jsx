import { useEffect, useMemo, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { Mail, ShieldCheck, Truck } from 'lucide-react'
import Rating from './common/Rating'
import Badge from './common/Badge'
import ImageWithFallback from './common/ImageWithFallback'
import QuantitySelector from './cart/QuantitySelector'
import WhatsAppButton from './WhatsAppButton'
import ProductGrid from './ProductGrid'
import ReviewCard from './ReviewCard'
import { formatCurrency, discountPercent } from '../utils/formatCurrency'
import { useCart } from '../context/CartContext'
import { useWishlist } from '../context/WishlistContext'
import { useCatalog } from '../context/CatalogContext'
import { getRelatedProducts } from '../data/products'
import { reviews } from '../data/reviews'
import { openEmailOrder } from '../utils/email'
import { useAuth } from '../context/AuthContext'
import { useRecentlyViewed } from '../context/RecentlyViewedContext'
import PincodeCheck from './PincodeCheck'
import RecentlyViewed from './RecentlyViewed'

export default function ProductDetails({ product }) {
  const [qty, setQty] = useState(1)
  const [active, setActive] = useState(0)
  const [tab, setTab] = useState('description')
  const { addItem } = useCart()
  const { has, toggle } = useWishlist()
  const { products } = useCatalog()
  const { user } = useAuth()
  const { push } = useRecentlyViewed()
  const navigate = useNavigate()

  useEffect(() => {
    push(product.id)
  }, [product.id, push])

  const images = product.images?.length ? product.images : [product.image]
  const off = discountPercent(product.originalPrice, product.price)
  const out = product.stock <= 0
  const related = useMemo(() => getRelatedProducts(product, products, 4), [product, products])
  const productReviews = reviews.filter((r) => r.productId === product.id)

  const buyNow = () => {
    addItem(product, qty)
    navigate('/checkout')
  }

  const emailOrder = () => {
    openEmailOrder({
      customer: user || {},
      items: [{ name: product.name, quantity: qty, price: product.price }],
      totals: { subtotal: product.price * qty, shipping: 0, total: product.price * qty },
    })
  }

  return (
    <div>
      <nav className="mb-6 text-xs text-muted">
        <Link to="/" className="hover:text-copper">
          Home
        </Link>
        <span className="px-1.5">/</span>
        <Link to="/shop" className="hover:text-copper">
          Shop
        </Link>
        <span className="px-1.5">/</span>
        <Link to={`/categories/${product.categorySlug}`} className="hover:text-copper">
          {product.category}
        </Link>
        <span className="px-1.5">/</span>
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <div>
          <div className="overflow-hidden rounded-3xl bg-sand">
            <ImageWithFallback
              src={images[active]}
              alt={product.name}
              className="aspect-square w-full object-cover"
            />
          </div>
          {images.length > 1 && (
            <div className="mt-3 flex gap-2 overflow-x-auto">
              {images.map((src, i) => (
                <button
                  key={src + i}
                  type="button"
                  onClick={() => setActive(i)}
                  className={`h-20 w-20 shrink-0 overflow-hidden rounded-xl border-2 ${
                    i === active ? 'border-copper' : 'border-transparent'
                  }`}
                >
                  <ImageWithFallback src={src} alt="" className="h-full w-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-copper">{product.category}</p>
          <h1 className="mt-2 font-display text-4xl leading-tight text-ink sm:text-5xl">{product.name}</h1>
          <div className="mt-3 flex flex-wrap items-center gap-3">
            <Rating value={product.rating} count={product.reviewCount} size="md" />
            <span className="text-xs text-muted">SKU {product.sku}</span>
          </div>

          <div className="mt-5 flex items-end gap-3">
            <span className="font-display text-4xl text-ink">{formatCurrency(product.price)}</span>
            {product.originalPrice > product.price && (
              <>
                <span className="text-lg text-muted line-through">{formatCurrency(product.originalPrice)}</span>
                <Badge>{off}% off</Badge>
              </>
            )}
          </div>

          <div className="mt-4">
            {out ? (
              <Badge tone="out">Out of stock</Badge>
            ) : product.stock < 6 ? (
              <Badge tone="low">Only {product.stock} left — order soon</Badge>
            ) : (
              <Badge tone="stock">In stock · {product.stock} available</Badge>
            )}
          </div>

          <p className="mt-5 text-sm leading-relaxed text-ink-soft">{product.description}</p>

          <div className="mt-6 flex flex-wrap items-center gap-4">
            <QuantitySelector value={qty} max={Math.max(1, product.stock)} onChange={setQty} />
            <button
              type="button"
              disabled={out}
              onClick={() => addItem(product, qty)}
              className="rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream disabled:opacity-40"
            >
              Add to cart
            </button>
            <button
              type="button"
              disabled={out}
              onClick={buyNow}
              className="rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white disabled:opacity-40"
            >
              Buy now
            </button>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <WhatsAppButton variant="inline" product={product} quantity={qty} />
            <button
              type="button"
              onClick={emailOrder}
              className="inline-flex items-center gap-2 rounded-full border border-stone px-5 py-3 text-sm font-semibold"
            >
              <Mail className="h-4 w-4" /> Email order
            </button>
            <button
              type="button"
              onClick={() => toggle(product)}
              className="rounded-full border border-stone px-5 py-3 text-sm font-semibold"
            >
              {has(product.id) ? 'Saved' : 'Save to wishlist'}
            </button>
          </div>

          <ul className="mt-8 grid gap-3 text-sm text-ink-soft sm:grid-cols-2">
            <li className="flex items-start gap-2 rounded-xl bg-sand px-3 py-3">
              <Truck className="mt-0.5 h-4 w-4 text-copper" />
              Free shipping above ₹999 across India
            </li>
            <li className="flex items-start gap-2 rounded-xl bg-sand px-3 py-3">
              <ShieldCheck className="mt-0.5 h-4 w-4 text-copper" />
              Replacement support within 7 days
            </li>
          </ul>
          <div className="mt-4">
            <PincodeCheck />
          </div>
        </div>
      </div>

      <div className="mt-14">
        <div className="flex gap-6 border-b border-stone">
          {['description', 'specifications', 'reviews'].map((t) => (
            <button
              key={t}
              type="button"
              onClick={() => setTab(t)}
              className={`border-b-2 pb-3 text-sm font-medium capitalize ${
                tab === t ? 'border-copper text-copper' : 'border-transparent text-muted'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
        <div className="py-6">
          {tab === 'description' && (
            <div>
              <p className="max-w-3xl text-sm leading-relaxed text-ink-soft">{product.description}</p>
              {product.features?.length > 0 && (
                <ul className="mt-4 grid gap-2 text-sm text-ink-soft sm:grid-cols-2">
                  {product.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span className="text-copper">✦</span> {f}
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
          {tab === 'specifications' && (
            <table className="w-full max-w-xl text-sm">
              <tbody>
                {Object.entries(product.specs || {}).map(([k, v]) => (
                  <tr key={k} className="border-b border-stone">
                    <th className="py-2.5 pr-4 text-left font-medium text-muted">{k}</th>
                    <td className="py-2.5 text-ink">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
          {tab === 'reviews' && (
            <div className="grid gap-4 md:grid-cols-2">
              {productReviews.length === 0 ? (
                <p className="text-sm text-muted">No written reviews yet. Be the first after your order arrives.</p>
              ) : (
                productReviews.map((r) => <ReviewCard key={r.id} review={r} />)
              )}
            </div>
          )}
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-8">
          <h2 className="font-display text-3xl text-ink">Related products</h2>
          <div className="mt-6">
            <ProductGrid products={related} />
          </div>
        </section>
      )}

      <RecentlyViewed excludeId={product.id} />
    </div>
  )
}
