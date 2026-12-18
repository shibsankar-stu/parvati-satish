import { useCatalog } from '../context/CatalogContext'
import { useRecentlyViewed } from '../context/RecentlyViewedContext'
import ProductGrid from './ProductGrid'

export default function RecentlyViewed({ excludeId }) {
  const { ids } = useRecentlyViewed()
  const { products } = useCatalog()
  const list = ids.filter((id) => id !== excludeId).map((id) => products.find((p) => p.id === id)).filter(Boolean)

  if (list.length < 2) return null

  return (
    <section className="mt-14">
      <h2 className="font-display text-3xl text-ink">Recently viewed</h2>
      <div className="mt-6">
        <ProductGrid products={list.slice(0, 4)} />
      </div>
    </section>
  )
}
