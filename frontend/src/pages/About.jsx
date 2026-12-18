import { Link } from 'react-router-dom'
import { aboutKitchen } from '../assets/media'

export default function About() {
  return (
    <div>
      <div className="relative h-64 overflow-hidden bg-ink sm:h-80">
        <img src={aboutKitchen} alt="" className="h-full w-full object-cover opacity-55" />
        <div className="absolute inset-0 bg-gradient-to-t from-ink to-transparent" />
        <div className="absolute inset-x-0 bottom-0 mx-auto max-w-6xl px-4 pb-10 sm:px-6">
          <p className="text-xs uppercase tracking-[0.28em] text-brass">Our house</p>
          <h1 className="mt-2 font-display text-4xl text-cream sm:text-6xl">About Parvati Enterprise</h1>
        </div>
      </div>
      <div className="mx-auto max-w-3xl px-4 py-14 sm:px-6">
        <p className="font-display text-2xl leading-snug text-ink-soft">
          Quality products for every kitchen — not as a slogan, but as the way the counter has been run since the first
          brass burner was sold in Shyambazar.
        </p>
        <div className="mt-8 space-y-4 text-sm leading-relaxed text-ink-soft">
          <p>
            Families in North Kolkata still walk in with a cracked mixer jar and leave with the right coupler, not a
            suggestion to buy a whole new machine. That habit — fix first, replace when it is honest to replace — is
            what we carried online.
          </p>
          <p>
            Today the catalogue covers gas chulhas, pressure cookers, induction cooktops, non-stick and steel cookware,
            mixer spare parts and the small household things that sit beside the stove. We stock ISI-marked hoses and
            regulators because a kitchen is not the place to save twenty rupees.
          </p>
          <p>
            Orders ship from Kolkata. WhatsApp is answered by the same people who stand at the shop. If a part does not
            fit, send a photograph of the old one. We will match it.
          </p>
        </div>
        <div className="mt-10 grid gap-4 sm:grid-cols-3">
          {[
            ['18+', 'Years at the market'],
            ['400+', 'Live SKUs'],
            ['12k', 'Kitchens supplied'],
          ].map(([n, l]) => (
            <div key={l} className="rounded-2xl bg-sand p-5">
              <p className="font-display text-4xl text-ink">{n}</p>
              <p className="mt-1 text-xs uppercase tracking-wider text-muted">{l}</p>
            </div>
          ))}
        </div>
        <Link to="/shop" className="mt-10 inline-flex rounded-full bg-copper px-6 py-3 text-sm font-semibold text-white">
          Shop the catalogue
        </Link>
      </div>
    </div>
  )
}
