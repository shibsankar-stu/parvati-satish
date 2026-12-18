import { useEffect, useMemo, useRef, useState } from 'react'
import { Search, X } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useCatalog } from '../context/CatalogContext'
import { searchProducts } from '../data/products'
import { formatCurrency } from '../utils/formatCurrency'
import ImageWithFallback from './common/ImageWithFallback'

export default function SearchBar({ compact = false, onSubmitNavigate = true, autoFocus = false }) {
  const [q, setQ] = useState('')
  const [open, setOpen] = useState(false)
  const { products } = useCatalog()
  const navigate = useNavigate()
  const boxRef = useRef(null)

  const results = useMemo(() => (q.trim().length >= 2 ? searchProducts(products, q).slice(0, 6) : []), [q, products])

  useEffect(() => {
    const onDoc = (e) => {
      if (!boxRef.current?.contains(e.target)) setOpen(false)
    }
    document.addEventListener('mousedown', onDoc)
    return () => document.removeEventListener('mousedown', onDoc)
  }, [])

  const go = (e) => {
    e?.preventDefault()
    if (!q.trim()) return
    if (onSubmitNavigate) {
      navigate(`/shop?q=${encodeURIComponent(q.trim())}`)
      setOpen(false)
    }
  }

  return (
    <div ref={boxRef} className={`relative ${compact ? 'w-full' : 'w-full max-w-md'}`}>
      <form onSubmit={go} className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted" />
        <input
          type="search"
          value={q}
          autoFocus={autoFocus}
          onChange={(e) => {
            setQ(e.target.value)
            setOpen(true)
          }}
          onFocus={() => setOpen(true)}
          placeholder="Search cookware, chulha, spare parts…"
          className="w-full rounded-full border border-stone bg-white py-2.5 pl-10 pr-10 text-sm text-ink placeholder:text-muted/80 focus:border-copper focus:outline-none"
          aria-label="Search products"
        />
        {q && (
          <button
            type="button"
            onClick={() => setQ('')}
            className="absolute right-3 top-1/2 -translate-y-1/2 text-muted hover:text-ink"
            aria-label="Clear search"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </form>
      {open && results.length > 0 && (
        <div className="absolute z-40 mt-2 w-full overflow-hidden rounded-2xl border border-stone bg-white shadow-xl">
          {results.map((p) => (
            <button
              key={p.id}
              type="button"
              onClick={() => {
                navigate(`/product/${p.id}`)
                setOpen(false)
                setQ('')
              }}
              className="flex w-full items-center gap-3 px-3 py-2.5 text-left hover:bg-sand"
            >
              <ImageWithFallback src={p.images?.[0]} alt="" className="h-12 w-12 rounded-lg object-cover" />
              <span className="min-w-0 flex-1">
                <span className="block truncate text-sm font-medium text-ink">{p.name}</span>
                <span className="text-xs text-muted">{p.category}</span>
              </span>
              <span className="text-sm font-semibold text-copper">{formatCurrency(p.price)}</span>
            </button>
          ))}
          <button
            type="button"
            onClick={go}
            className="block w-full border-t border-stone px-3 py-2.5 text-center text-sm font-medium text-copper hover:bg-sand"
          >
            View all results
          </button>
        </div>
      )}
    </div>
  )
}
