import { Link } from 'react-router-dom'
import ImageWithFallback from './common/ImageWithFallback'

export default function CategoryCard({ category, large = false }) {
  return (
    <Link
      to={`/categories/${category.slug}`}
      className={`group relative block overflow-hidden rounded-2xl bg-sand ${large ? 'min-h-[280px]' : 'min-h-[200px]'}`}
    >
      <ImageWithFallback
        src={category.image}
        alt={category.name}
        className="product-image absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-ink/20 to-transparent transition group-hover:from-ink/90" />
      <div className="absolute inset-x-0 bottom-0 p-5">
        <h3 className="font-display text-2xl text-cream">{category.shortName || category.name}</h3>
        <p className="mt-1 line-clamp-2 text-xs text-stone">{category.description}</p>
        <span className="mt-3 inline-block text-xs font-semibold uppercase tracking-wider text-brass-soft">
          Shop collection
        </span>
      </div>
    </Link>
  )
}
