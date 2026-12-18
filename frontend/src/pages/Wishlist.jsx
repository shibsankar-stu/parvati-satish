import { Link } from 'react-router-dom'
import { Heart } from 'lucide-react'
import ProductGrid from '../components/ProductGrid'
import EmptyState from '../components/common/EmptyState'
import { useWishlist } from '../context/WishlistContext'
import { useCatalog } from '../context/CatalogContext'

export default function Wishlist() {
  const { ids } = useWishlist()
  const { products } = useCatalog()
  const wished = products.filter((p) => ids.includes(p.id))

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-copper">Saved</p>
      <h1 className="mt-2 font-display text-4xl text-ink">Wishlist</h1>
      <p className="mt-2 text-sm text-muted">{wished.length} saved item{wished.length === 1 ? '' : 's'}</p>
      <div className="mt-8">
        {wished.length === 0 ? (
          <EmptyState
            icon={Heart}
            title="Nothing saved yet"
            body="Tap the heart on a product to keep it here."
            action={
              <Link to="/shop" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream">
                Browse the shop
              </Link>
            }
          />
        ) : (
          <ProductGrid products={wished} />
        )}
      </div>
    </div>
  )
}
