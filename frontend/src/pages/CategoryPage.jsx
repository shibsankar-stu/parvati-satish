import { Link, useParams } from 'react-router-dom'
import ProductGrid from '../components/ProductGrid'
import { getCategoryBySlug } from '../data/categories'
import { useCatalog } from '../context/CatalogContext'
import EmptyState from '../components/common/EmptyState'
import { PackageSearch } from 'lucide-react'

export default function CategoryPage() {
  const { slug } = useParams()
  const category = getCategoryBySlug(slug)
  const { products } = useCatalog()
  const list = products.filter((p) => p.categorySlug === slug)

  if (!category) {
    return (
      <EmptyState
        icon={PackageSearch}
        title="Category not found"
        action={
          <Link to="/categories" className="rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream">
            All categories
          </Link>
        }
      />
    )
  }

  return (
    <div>
      <div className="relative h-56 overflow-hidden bg-ink sm:h-72">
        <img src={category.image} alt="" className="h-full w-full object-cover opacity-50" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 to-ink/20" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-8 sm:px-6">
          <p className="text-xs uppercase tracking-[0.28em] text-brass">Category</p>
          <h1 className="mt-1 font-display text-4xl text-cream sm:text-5xl">{category.name}</h1>
          <p className="mt-2 max-w-xl text-sm text-stone">{category.description}</p>
        </div>
      </div>
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <ProductGrid products={list} emptyTitle={`No ${category.name} in stock right now`} />
      </div>
    </div>
  )
}
