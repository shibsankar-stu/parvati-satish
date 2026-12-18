import { Link } from 'react-router-dom'
import CategoryCard from './CategoryCard'
import { homeCategories } from '../data/categories'

export default function CategorySection() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-copper">Collections</p>
          <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Shop by category</h2>
        </div>
        <Link to="/categories" className="hidden text-sm font-semibold text-copper hover:underline sm:inline">
          All categories
        </Link>
      </div>
      <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
        {homeCategories.map((c, i) => (
          <CategoryCard key={c.id} category={c} large={i === 0 || i === 5} />
        ))}
      </div>
    </section>
  )
}
