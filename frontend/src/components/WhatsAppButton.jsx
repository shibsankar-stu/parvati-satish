import { MessageCircle } from 'lucide-react'
import { openWhatsApp, buildProductOrderMessage, buildCartOrderMessage, openWhatsAppChat } from '../utils/whatsapp'

export default function WhatsAppButton({
  variant = 'float',
  product,
  quantity = 1,
  items,
  customer,
  totals,
  label,
  className = '',
}) {
  const handle = () => {
    if (product) {
      openWhatsApp(buildProductOrderMessage({ product, quantity }))
      return
    }
    if (items?.length) {
      openWhatsApp(buildCartOrderMessage({ items, customer, totals }))
      return
    }
    openWhatsAppChat()
  }

  if (variant === 'float') {
    return (
      <button
        type="button"
        onClick={handle}
        className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-[#25D366] px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-emerald-900/20 transition hover:scale-[1.03] hover:bg-[#1ebe5d]"
        aria-label="Chat on WhatsApp"
      >
        <MessageCircle className="h-5 w-5" />
        <span className="hidden sm:inline">Order on WhatsApp</span>
      </button>
    )
  }

  return (
    <button
      type="button"
      onClick={handle}
      className={`inline-flex items-center justify-center gap-2 rounded-full bg-[#25D366] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#1ebe5d] ${className}`}
    >
      <MessageCircle className="h-4 w-4" />
      {label || 'Order on WhatsApp'}
    </button>
  )
}
