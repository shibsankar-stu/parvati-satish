import ProductCard from './ProductCard'
import EmptyState from './common/EmptyState'
import { PackageSearch } from 'lucide-react'

export default function ProductGrid({ products, emptyTitle = 'No products found', emptyBody }) {
  if (!products?.length) {
    return (
      <EmptyState
        icon={PackageSearch}
        title={emptyTitle}
        body={emptyBody || 'Try another category, a wider price range, or clear the filters.'}
      />
    )
  }

  return (
    <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 xl:grid-cols-4">
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  )
}
