import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'
import { formatCurrency } from '../utils/formatCurrency'
import { heroKitchen, imgGasStove } from '../assets/media'

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-ink">
      <div className="absolute inset-0">
        <img
          src={heroKitchen}
          alt="A Kolkata kitchen: pressure cooker, masala dabba and roti on a two-burner chulha"
          className="h-full w-full object-cover opacity-50"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-ink via-ink/80 to-ink/25" />
      </div>

      <div className="relative mx-auto grid min-h-[86vh] max-w-6xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr]">
        <div className="max-w-xl">
          <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.32em] text-brass">
            Parvati Enterprise · Kolkata
          </p>
          <h1 className="animate-fade-up delay-100 mt-4 font-display text-4xl leading-[1.08] text-cream sm:text-6xl">
            Everything Your Kitchen Needs, All in One Place.
          </h1>
          <p className="animate-fade-up delay-200 mt-5 max-w-md text-base leading-relaxed text-stone">
            Shop quality kitchen appliances, cookware, accessories and spare parts from Parvati Enterprise.
          </p>
          <div className="animate-fade-up delay-300 mt-8 flex flex-wrap gap-3">
            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white transition hover:bg-copper-light"
            >
              Shop Now <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              to="/categories"
              className="inline-flex items-center gap-2 rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-cream transition hover:bg-white/10"
            >
              Explore Categories
            </Link>
          </div>
          <dl className="animate-fade-up delay-400 mt-12 grid max-w-md grid-cols-3 gap-4 border-t border-white/10 pt-6">
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-stone">Years in trade</dt>
              <dd className="font-display text-3xl text-cream">18+</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-stone">SKUs in stock</dt>
              <dd className="font-display text-3xl text-cream">400+</dd>
            </div>
            <div>
              <dt className="text-[11px] uppercase tracking-wider text-stone">Kitchens served</dt>
              <dd className="font-display text-3xl text-cream">12k</dd>
            </div>
          </dl>
        </div>

        <aside className="animate-fade-up delay-200 hidden justify-self-end lg:block">
          <div className="w-[320px] overflow-hidden rounded-3xl border border-white/10 bg-cream/95 shadow-2xl">
            <img src={imgGasStove} alt="Premium 2 burner gas stove" className="h-48 w-full object-cover" />
            <div className="p-5">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-copper">This week’s pick</p>
              <h3 className="mt-1 font-display text-2xl text-ink">Premium 2 Burner Gas Stove</h3>
              <p className="mt-2 text-sm text-muted">ISI brass burners. Built for daily dal and roti.</p>
              <div className="mt-4 flex items-end justify-between">
                <div>
                  <p className="text-lg font-semibold text-ink">{formatCurrency(2499)}</p>
                  <p className="text-xs text-muted line-through">{formatCurrency(2999)}</p>
                </div>
                <Link to="/product/1" className="text-sm font-semibold text-copper hover:underline">
                  View →
                </Link>
              </div>
            </div>
          </div>
        </aside>
      </div>
    </section>
  )
}
