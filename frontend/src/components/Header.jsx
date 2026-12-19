import { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { ChevronDown, Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react'
import Logo from './common/Logo'
import SearchBar from './SearchBar'
import { useCart } from '../context/CartContext'
import { useAuth } from '../context/AuthContext'
import { useWishlist } from '../context/WishlistContext'
import { categories } from '../data/categories'

const nav = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/categories', label: 'Categories', mega: true },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)
  const { totals, setDrawerOpen } = useCart()
  const { isAuthenticated, user, isAdmin } = useAuth()
  const { ids } = useWishlist()
  const location = useLocation()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    setMobile(false)
    setSearchOpen(false)
  }, [location.pathname, location.search])

  useEffect(() => {
    if (!mobile) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event) => {
      if (event.key === 'Escape') setMobile(false)
    }
    const desktop = window.matchMedia('(min-width: 1024px)')
    const onViewportChange = (event) => {
      if (event.matches) setMobile(false)
    }
    document.addEventListener('keydown', onKeyDown)
    desktop.addEventListener('change', onViewportChange)
    return () => {
      document.body.style.overflow = previousOverflow
      document.removeEventListener('keydown', onKeyDown)
      desktop.removeEventListener('change', onViewportChange)
    }
  }, [mobile])

  return (
    <header className={`sticky top-0 z-50 transition ${scrolled ? 'bg-cream/95 shadow-sm backdrop-blur' : 'bg-cream'}`}>
      <div className="mx-auto flex h-[72px] max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-stone text-ink lg:hidden"
            onClick={() => setMobile(true)}
            aria-label="Open menu"
          >
            <Menu className="h-5 w-5" />
          </button>
          <Logo />
        </div>

        <nav className="hidden items-center gap-7 lg:flex">
          {nav.map((item) =>
            item.mega ? (
              <div key={item.to} className="group relative">
                <NavLink
                  to={item.to}
                  className={({ isActive }) =>
                    `inline-flex items-center gap-1 text-[13px] font-medium tracking-wide transition ${
                      isActive ? 'text-copper' : 'text-ink-soft hover:text-copper'
                    }`
                  }
                >
                  {item.label}
                  <ChevronDown className="h-3.5 w-3.5" />
                </NavLink>
                <div className="invisible absolute left-1/2 top-full z-40 w-[520px] -translate-x-1/2 pt-4 opacity-0 transition group-hover:visible group-hover:opacity-100">
                  <div className="grid grid-cols-2 gap-1 rounded-2xl border border-stone bg-cream p-3 shadow-xl">
                    {categories.map((c) => (
                      <Link
                        key={c.id}
                        to={`/categories/${c.slug}`}
                        className="rounded-xl px-3 py-2.5 text-sm text-ink-soft hover:bg-sand hover:text-copper"
                      >
                        {c.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.to === '/'}
                className={({ isActive }) =>
                  `text-[13px] font-medium tracking-wide transition ${
                    isActive ? 'text-copper' : 'text-ink-soft hover:text-copper'
                  }`
                }
              >
                {item.label}
              </NavLink>
            )
          )}
        </nav>

        <div className="hidden flex-1 justify-center px-6 xl:flex">
          <SearchBar />
        </div>

        <div className="flex items-center gap-1.5 sm:gap-2">
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sand xl:hidden"
            onClick={() => setSearchOpen((v) => !v)}
            aria-label="Search"
          >
            <Search className="h-5 w-5" />
          </button>
          <Link
            to="/account"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sand"
            aria-label="Account"
          >
            <User className="h-5 w-5" />
            {isAuthenticated && <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-forest" />}
          </Link>
          <Link
            to="/wishlist"
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sand"
            aria-label="Wishlist"
          >
            <Heart className="h-5 w-5" />
            {ids.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-copper px-1 text-[10px] font-semibold text-white">
                {ids.length}
              </span>
            )}
          </Link>
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            className="relative grid h-10 w-10 place-items-center rounded-full text-ink hover:bg-sand"
            aria-label="Open cart"
          >
            <ShoppingBag className="h-5 w-5" />
            {totals.count > 0 && (
              <span className="absolute -right-0.5 -top-0.5 grid h-4 min-w-4 place-items-center rounded-full bg-ink px-1 text-[10px] font-semibold text-cream">
                {totals.count}
              </span>
            )}
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-stone px-4 py-3 xl:hidden">
          <SearchBar autoFocus />
        </div>
      )}

      {mobile && createPortal(
        <div className="fixed inset-0 z-[60] lg:hidden" role="dialog" aria-modal="true" aria-label="Navigation menu">
          <button type="button" className="absolute inset-0 bg-ink/40" onClick={() => setMobile(false)} aria-label="Close menu" />
          <div className="absolute inset-y-0 left-0 flex w-[min(86vw,340px)] flex-col overflow-y-auto overscroll-contain bg-cream shadow-2xl animate-slide-in-left">
            <div className="flex items-center justify-between border-b border-stone px-4 py-4">
              <Logo />
              <button type="button" onClick={() => setMobile(false)} className="rounded-full p-2 hover:bg-sand" aria-label="Close">
                <X className="h-5 w-5" />
              </button>
            </div>
            <nav className="flex flex-col px-3 py-4">
              {nav.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={() => setMobile(false)}
                  className={({ isActive }) =>
                    `rounded-xl px-3 py-3 text-base ${isActive ? 'bg-sand text-copper' : 'text-ink'}`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <p className="mt-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-muted">Aisles</p>
              {categories.slice(0, 6).map((c) => (
                <Link key={c.id} to={`/categories/${c.slug}`} onClick={() => setMobile(false)} className="rounded-xl px-3 py-2 text-sm text-ink-soft">
                  {c.name}
                </Link>
              ))}
            </nav>
            <div className="mt-auto space-y-2 border-t border-stone p-4 text-sm">
              <p className="text-muted">{isAuthenticated ? `Signed in as ${user.name}` : 'Welcome to Parvati Enterprise'}</p>
              <Link to={isAuthenticated ? '/account' : '/login'} onClick={() => setMobile(false)} className="block font-medium text-copper">
                {isAuthenticated ? 'My account' : 'Login / Register'}
              </Link>
              {isAdmin && (
                <Link to="/admin/dashboard" onClick={() => setMobile(false)} className="block font-medium text-ink">
                  Admin dashboard
                </Link>
              )}
            </div>
          </div>
        </div>,
        document.body,
      )}
    </header>
  )
}
