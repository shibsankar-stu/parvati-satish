import { Link } from 'react-router-dom'

export default function Logo({ className = '', light = false, compact = false }) {
  return (
    <Link to="/" className={`group flex items-center gap-2.5 ${className}`} aria-label="Parvati Enterprise home">
      <span className="relative grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-ink text-brass shadow-sm">
        <svg viewBox="0 0 48 48" className="h-7 w-7" fill="none" aria-hidden>
          <path d="M12 32c0-8 5.4-13 12-14.6C31.6 19 37 24 37 32" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
          <path d="M24 10c2.2 4.2 1.7 6.9 0 9.6-1.7-2.7-2.2-5.4 0-9.6z" fill="#C05621" />
          <path d="M19.4 15c1.8 3.5 1.1 5.9-.3 8.1-1.9-2.4-2.2-5 .3-8.1z" fill="#DD6B20" />
          <path d="M28.6 15c-1.8 3.5-1.1 5.9.3 8.1 1.9-2.4 2.2-5-.3-8.1z" fill="#E07A2F" />
          <ellipse cx="24" cy="33.4" rx="13" ry="3.3" stroke="currentColor" strokeWidth="1.7" />
          <path d="M11 33.4c0 2.9 5.8 5.2 13 5.2s13-2.3 13-5.2" stroke="currentColor" strokeWidth="1.7" />
        </svg>
      </span>
      {!compact && (
        <span className="leading-none">
          <span className={`block font-display text-[1.35rem] font-semibold tracking-wide ${light ? 'text-cream' : 'text-ink'}`}>
            Parvati
          </span>
          <span className={`block text-[0.62rem] font-medium uppercase tracking-[0.28em] ${light ? 'text-brass-soft' : 'text-copper'}`}>
            Enterprise
          </span>
        </span>
      )}
    </Link>
  )
}
