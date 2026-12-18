import { Link } from 'react-router-dom'
import CategoryCard from '../components/CategoryCard'
import { categories } from '../data/categories'

export default function Categories() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <p className="text-xs font-semibold uppercase tracking-[0.28em] text-copper">Browse</p>
      <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Categories</h1>
      <p className="mt-3 max-w-xl text-sm text-muted">
        From the chulha on the counter to the coupler inside the mixer. Every aisle a working kitchen needs.
      </p>
      <div className="mt-10 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {categories.map((c) => (
          <CategoryCard key={c.id} category={c} />
        ))}
      </div>
      <p className="mt-10 text-center text-sm text-muted">
        Looking for something specific?{' '}
        <Link to="/shop" className="font-semibold text-copper">
          Search the full shop
        </Link>
      </p>
    </div>
  )
}
