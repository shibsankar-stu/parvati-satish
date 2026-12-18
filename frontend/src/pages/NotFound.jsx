import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="mx-auto max-w-lg px-4 py-24 text-center">
      <p className="text-xs uppercase tracking-[0.28em] text-copper">404</p>
      <h1 className="mt-3 font-display text-5xl">This shelf is empty.</h1>
      <p className="mt-3 text-sm text-muted">The page you asked for is not in the shop. Try the catalogue instead.</p>
      <Link to="/" className="mt-8 inline-flex rounded-full bg-ink px-6 py-3 text-sm font-semibold text-cream">
        Back home
      </Link>
    </div>
  )
}
