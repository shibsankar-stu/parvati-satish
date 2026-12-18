import { Link } from 'react-router-dom'
import { Mail, MapPin, Phone } from 'lucide-react'
import Logo from './common/Logo'
import { BUSINESS } from '../config'
import { categories } from '../data/categories'

export default function Footer() {
  return (
    <footer className="border-t border-stone bg-[#16110d] text-stone">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Logo light />
          <p className="mt-4 text-sm leading-relaxed text-stone/80">{BUSINESS.tagline}</p>
          <p className="mt-3 text-sm leading-relaxed">
            A Kolkata kitchen-goods house for gas chulhas, cookers, induction and the spare parts that keep a home running.
          </p>
        </div>

        <div>
          <h3 className="font-display text-xl text-cream">Shop</h3>
          <ul className="mt-4 space-y-2 text-sm">
            {categories.slice(0, 6).map((c) => (
              <li key={c.id}>
                <Link to={`/categories/${c.slug}`} className="hover:text-brass-soft">
                  {c.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl text-cream">Company</h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-brass-soft">
                About us
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-brass-soft">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/shop" className="hover:text-brass-soft">
                All products
              </Link>
            </li>
            <li>
              <Link to="/account" className="hover:text-brass-soft">
                My orders
              </Link>
            </li>
            <li>
              <Link to="/faq" className="hover:text-brass-soft">
                FAQ
              </Link>
            </li>
            <li>
              <Link to="/shipping" className="hover:text-brass-soft">
                Shipping
              </Link>
            </li>
            <li>
              <Link to="/returns" className="hover:text-brass-soft">
                Replacements
              </Link>
            </li>
            <li>
              <Link to="/admin/login" className="hover:text-brass-soft">
                Staff login
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-display text-xl text-cream">Visit & call</h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <span>
                {BUSINESS.address}
                <br />
                {BUSINESS.city}, {BUSINESS.state} {BUSINESS.pincode}
              </span>
            </li>
            <li className="flex gap-2">
              <Phone className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <a href={`tel:${BUSINESS.phoneRaw}`} className="hover:text-brass-soft">
                {BUSINESS.phone}
              </a>
            </li>
            <li className="flex gap-2">
              <Mail className="mt-0.5 h-4 w-4 shrink-0 text-brass" />
              <a href={`mailto:${BUSINESS.email}`} className="hover:text-brass-soft">
                {BUSINESS.email}
              </a>
            </li>
            <li className="text-stone/70">{BUSINESS.hours}</li>
            <li className="text-xs text-stone/60">GSTIN {BUSINESS.gstin}</li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-5 text-xs text-stone/60 sm:flex-row sm:px-6">
          <p>© {new Date().getFullYear()} {BUSINESS.name}. All rights reserved.</p>
          <p>Prices in INR. Demo storefront — payment gateway ready to connect.</p>
        </div>
      </div>
    </footer>
  )
}
