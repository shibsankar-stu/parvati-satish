import FaqList from '../components/common/FaqList'
import { Link } from 'react-router-dom'

export default function Faq() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <p className="text-xs uppercase tracking-[0.28em] text-copper">Help</p>
      <h1 className="mt-2 font-display text-4xl text-ink sm:text-5xl">Frequently asked</h1>
      <p className="mt-3 text-sm text-muted">
        If the answer is not here,{' '}
        <Link to="/contact" className="text-copper">
          write to the shop
        </Link>{' '}
        or use WhatsApp — a person replies during counter hours.
      </p>
      <div className="mt-8">
        <FaqList />
      </div>
    </div>
  )
}
