import { Link } from 'react-router-dom'
import { BadgeCheck, Headphones, RefreshCcw, Truck } from 'lucide-react'
import Hero from '../components/Hero'
import CategorySection from '../components/CategorySection'
import ProductGrid from '../components/ProductGrid'
import Newsletter from '../components/Newsletter'
import ReviewCard from '../components/ReviewCard'
import PromoBanner from '../components/PromoBanner'
import FaqList from '../components/common/FaqList'
import { useCatalog } from '../context/CatalogContext'
import { testimonials } from '../data/reviews'
import { aboutKitchen } from '../assets/media'

const trust = [
  { icon: BadgeCheck, title: 'ISI-grade hardware', body: 'Stoves, hoses and cookers sourced to Indian safety marks.' },
  { icon: Truck, title: 'Ships from Kolkata', body: 'Packed the same day if you order before 3 PM.' },
  { icon: Headphones, title: 'WhatsApp counter', body: 'Ask which coupler fits your mixer. A person answers.' },
  { icon: RefreshCcw, title: '7-day replacement', body: 'Damaged in transit? We replace it. No runaround.' },
]

export default function Home() {
  const { products } = useCatalog()
  const bestsellers = products.filter((p) => p.bestseller).slice(0, 8)
  const fresh = products.filter((p) => p.isNew).slice(0, 4)

  return (
    <div>
      <Hero />

      <section className="border-b border-stone bg-white">
        <div className="mx-auto grid max-w-6xl gap-6 px-4 py-10 sm:grid-cols-2 sm:px-6 lg:grid-cols-4">
          {trust.map((t) => (
            <div key={t.title} className="flex gap-3">
              <t.icon className="mt-0.5 h-5 w-5 shrink-0 text-copper" />
              <div>
                <h3 className="text-sm font-semibold text-ink">{t.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted">{t.body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <CategorySection />

      <PromoBanner />

      <section className="bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="flex items-end justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.28em] text-copper">Most loved</p>
              <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Bestsellers</h2>
            </div>
            <Link to="/shop?sort=bestseller" className="text-sm font-semibold text-copper hover:underline">
              View all
            </Link>
          </div>
          <div className="mt-8">
            <ProductGrid products={bestsellers} />
          </div>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl items-center gap-8 px-4 py-16 sm:px-6 lg:grid-cols-2">
        <div className="overflow-hidden rounded-3xl">
          <img
            src={aboutKitchen}
            alt="A working Indian kitchen counter"
            className="h-full min-h-[320px] w-full object-cover"
          />
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-copper">Since the market stall</p>
          <h2 className="mt-2 font-display text-4xl text-ink sm:text-5xl">A shop that still knows spare parts.</h2>
          <p className="mt-4 text-sm leading-relaxed text-ink-soft">
            Parvati Enterprise began as a counter in Shyambazar that sold brass burners and mixer couplers when the big
            showrooms would not. The catalogue is larger now — glass-top hobs, granite cookware, induction — but the
            instinct is the same: sell what a kitchen actually uses, and keep the spare for when it breaks.
          </p>
          <Link
            to="/about"
            className="mt-6 inline-flex rounded-full border border-ink px-5 py-2.5 text-sm font-semibold text-ink hover:bg-ink hover:text-cream"
          >
            Our story
          </Link>
        </div>
      </section>

      {fresh.length > 0 && (
        <section className="bg-sand/60 py-16">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-display text-4xl text-ink">Just in</h2>
            <p className="mt-2 text-sm text-muted">New glass tops, inner-lid cookers and granite sets.</p>
            <div className="mt-8">
              <ProductGrid products={fresh} />
            </div>
          </div>
        </section>
      )}

      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <h2 className="font-display text-4xl text-ink">From kitchens we supply</h2>
        <div className="mt-8 grid gap-4 md:grid-cols-3">
          {testimonials.map((t) => (
            <ReviewCard key={t.id} review={t} />
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-4 pb-16 sm:px-6">
        <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.28em] text-copper">Good to know</p>
            <h2 className="mt-2 font-display text-4xl text-ink">Questions we hear at the counter</h2>
            <p className="mt-3 text-sm text-muted">
              The same answers we give in Shyambazar — shipping, fitment and what we will (and will not) replace.
            </p>
          </div>
          <FaqList />
        </div>
      </section>

      <Newsletter />
    </div>
  )
}
