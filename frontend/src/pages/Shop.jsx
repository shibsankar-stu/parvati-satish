import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import { SlidersHorizontal, X } from 'lucide-react'
import ProductGrid from '../components/ProductGrid'
import Pagination from '../components/common/Pagination'
import { ProductGridSkeleton } from '../components/Loading'
import { useCatalog } from '../context/CatalogContext'
import { categories } from '../data/categories'
import { searchProducts } from '../data/products'

const PAGE_SIZE = 12

const pricePresets = [
  { id: 'all', label: 'Any price', min: 0, max: 999999 },
  { id: 'u500', label: 'Under ₹500', min: 0, max: 500 },
  { id: '500-1500', label: '₹500 – ₹1,500', min: 500, max: 1500 },
  { id: '1500-3000', label: '₹1,500 – ₹3,000', min: 1500, max: 3000 },
  { id: '3000p', label: '₹3,000+', min: 3000, max: 999999 },
]

export default function Shop() {
  const { products } = useCatalog()
  const [params, setParams] = useSearchParams()
  const [loading, setLoading] = useState(true)
  const [filtersOpen, setFiltersOpen] = useState(false)

  const q = params.get('q') || ''
  const cat = params.get('cat') || 'all'
  const priceId = params.get('price') || 'all'
  const sort = params.get('sort') || 'featured'
  const stock = params.get('stock') || 'all'
  const page = Number(params.get('page') || 1)

  useEffect(() => {
    setLoading(true)
    const t = window.setTimeout(() => setLoading(false), 350)
    return () => window.clearTimeout(t)
  }, [q, cat, priceId, sort, stock, page])

  const setFilter = (patch) => {
    const next = new URLSearchParams(params)
    Object.entries(patch).forEach(([k, v]) => {
      if (!v || v === 'all' || v === 1) next.delete(k)
      else next.set(k, String(v))
    })
    if (!('page' in patch)) next.delete('page')
    setParams(next)
  }

  const filtered = useMemo(() => {
    let list = searchProducts(products, q)
    if (cat !== 'all') list = list.filter((p) => p.categorySlug === cat)
    const preset = pricePresets.find((p) => p.id === priceId) || pricePresets[0]
    list = list.filter((p) => p.price >= preset.min && p.price <= preset.max)
    if (stock === 'in') list = list.filter((p) => p.stock > 0)
    if (stock === 'out') list = list.filter((p) => p.stock <= 0)

    const sorted = [...list]
    if (sort === 'price-asc') sorted.sort((a, b) => a.price - b.price)
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price - a.price)
    else if (sort === 'rating') sorted.sort((a, b) => b.rating - a.rating)
    else if (sort === 'newest') sorted.sort((a, b) => Number(b.isNew) - Number(a.isNew) || b.id - a.id)
    else if (sort === 'bestseller') sorted.sort((a, b) => Number(b.bestseller) - Number(a.bestseller))
    return sorted
  }, [products, q, cat, priceId, sort, stock])

  const pages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE))
  const pageSafe = Math.min(page, pages)
  const slice = filtered.slice((pageSafe - 1) * PAGE_SIZE, pageSafe * PAGE_SIZE)

  const Filters = (
    <div className="space-y-7">
      <div>
        <h3 className="text-sm font-semibold text-ink">Category</h3>
        <ul className="mt-3 space-y-1.5">
          <li>
            <button
              type="button"
              onClick={() => setFilter({ cat: 'all' })}
              className={`text-sm ${cat === 'all' ? 'font-semibold text-copper' : 'text-ink-soft'}`}
            >
              All products
            </button>
          </li>
          {categories.map((c) => (
            <li key={c.id}>
              <button
                type="button"
                onClick={() => setFilter({ cat: c.slug })}
                className={`text-sm ${cat === c.slug ? 'font-semibold text-copper' : 'text-ink-soft hover:text-copper'}`}
              >
                {c.name}
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <h3 className="text-sm font-semibold text-ink">Price</h3>
        <ul className="mt-3 space-y-1.5">
          {pricePresets.map((p) => (
            <li key={p.id}>
              <button
                type="button"
                onClick={() => setFilter({ price: p.id })}
                className={`text-sm ${priceId === p.id ? 'font-semibold text-copper' : 'text-ink-soft hover:text-copper'}`}
              >
                {p.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-copper">Catalogue</p>
          <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Shop</h1>
          <p className="mt-2 text-sm text-muted">
            {q ? `Results for “${q}” · ` : ''}
            {filtered.length} product{filtered.length === 1 ? '' : 's'}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setFiltersOpen(true)}
            className="inline-flex items-center gap-2 rounded-full border border-stone px-4 py-2 text-sm lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" /> Filters
          </button>
          <label className="text-sm text-muted">
            Sort
            <select
              value={sort}
              onChange={(e) => setFilter({ sort: e.target.value })}
              className="ml-2 rounded-full border border-stone bg-white px-3 py-2 text-sm text-ink"
            >
              <option value="featured">Featured</option>
              <option value="bestseller">Bestsellers</option>
              <option value="newest">Newest</option>
              <option value="price-asc">Price: low to high</option>
              <option value="price-desc">Price: high to low</option>
              <option value="rating">Top rated</option>
            </select>
          </label>
        </div>
      </div>

      <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside className="hidden lg:block">{Filters}</aside>
        <div>
          {loading ? <ProductGridSkeleton /> : <ProductGrid products={slice} />}
          <Pagination page={pageSafe} pages={pages} onChange={(p) => setFilter({ page: p })} />
        </div>
      </div>

      {filtersOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button type="button" className="absolute inset-0 bg-ink/40" onClick={() => setFiltersOpen(false)} aria-label="Close filters" />
          <div className="absolute inset-y-0 left-0 w-[min(86vw,320px)] bg-cream p-5 shadow-2xl animate-slide-in-left">
            <div className="mb-4 flex items-center justify-between">
              <h2 className="font-display text-2xl">Filters</h2>
              <button type="button" onClick={() => setFiltersOpen(false)} aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            {Filters}
          </div>
        </div>
      )}
    </div>
  )
}
