import { Link, useParams } from 'react-router-dom'
import ProductDetails from '../components/ProductDetails'
import EmptyState from '../components/common/EmptyState'
import { useCatalog } from '../context/CatalogContext'
import { PackageSearch } from 'lucide-react'

export default function Product() {
  const { id } = useParams()
  const { getById } = useCatalog()
  const product = getById(id)

  if (!product) {
    return (
      <div className="mx-auto max-w-6xl px-4 py-20">
        <EmptyState
          icon={PackageSearch}
          title="Product not found"
          body="It may have been removed from the catalogue."
          action={
            <Link to="/shop" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream">
              Back to shop
            </Link>
          }
        />
      </div>
    )
  }

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <ProductDetails product={product} />
    </div>
  )
}
