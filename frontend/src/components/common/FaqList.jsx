import { useState } from 'react'
import { ChevronDown } from 'lucide-react'
import { faqs as defaultFaqs } from '../../data/faq'

export default function FaqList({ items = defaultFaqs }) {
  const [open, setOpen] = useState(0)

  return (
    <div className="divide-y divide-stone rounded-2xl border border-stone bg-white">
      {items.map((item, i) => {
        const isOpen = open === i
        return (
          <div key={item.q}>
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left"
              aria-expanded={isOpen}
            >
              <span className="font-medium text-ink">{item.q}</span>
              <ChevronDown className={`h-4 w-4 shrink-0 text-muted transition ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            {isOpen && <p className="px-5 pb-4 text-sm leading-relaxed text-ink-soft">{item.a}</p>}
          </div>
        )
      })}
    </div>
  )
}
