import { Link } from 'react-router-dom'
import { imgGlassHob } from '../assets/media'

export default function PromoBanner() {
  return (
    <section className="mx-auto max-w-6xl px-4 sm:px-6">
      <div className="grid overflow-hidden rounded-3xl bg-ink text-cream lg:grid-cols-2">
        <div className="flex flex-col justify-center p-8 sm:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-brass">Kitchen week</p>
          <h2 className="mt-3 font-display text-4xl leading-tight sm:text-5xl">Glass-top hobs from ₹3,899.</h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone">
            Auto ignition, jumbo burner, 2-year cover. The stove that looks right on a modular counter and still takes a
            heavy cooker.
          </p>
          <Link
            to="/product/42"
            className="mt-6 inline-flex w-fit rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white hover:bg-copper-light"
          >
            View the hob
          </Link>
        </div>
        <img src={imgGlassHob} alt="2 burner toughened glass hob" className="h-64 w-full object-cover lg:h-full" />
      </div>
    </section>
  )
}
