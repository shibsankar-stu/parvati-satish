import { Trash2 } from 'lucide-react'
import { Link } from 'react-router-dom'
import QuantitySelector from './cart/QuantitySelector'
import ImageWithFallback from './common/ImageWithFallback'
import { formatCurrency } from '../utils/formatCurrency'
import { useCart } from '../context/CartContext'

export default function CartItem({ item, compact = false }) {
  const { updateQty, removeItem } = useCart()

  return (
    <div className={`flex gap-3 ${compact ? 'py-3' : 'border-b border-stone py-4'}`}>
      <Link to={`/product/${item.id}`} className="h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-sand">
        <ImageWithFallback src={item.image} alt={item.name} className="h-full w-full object-cover" />
      </Link>
      <div className="min-w-0 flex-1">
        <div className="flex items-start justify-between gap-2">
          <div>
            <Link to={`/product/${item.id}`} className="line-clamp-2 text-sm font-medium text-ink hover:text-copper">
              {item.name}
            </Link>
            <p className="mt-0.5 text-xs text-muted">{item.category}</p>
          </div>
          <button
            type="button"
            onClick={() => removeItem(item.id)}
            className="rounded-full p-1.5 text-muted hover:bg-sand hover:text-rose"
            aria-label={`Remove ${item.name}`}
          >
            <Trash2 className="h-4 w-4" />
          </button>
        </div>
        <div className="mt-3 flex items-center justify-between">
          <QuantitySelector
            size="sm"
            value={item.quantity}
            max={item.stock || 99}
            onChange={(q) => updateQty(item.id, q)}
          />
          <p className="text-sm font-semibold text-ink">{formatCurrency(item.price * item.quantity)}</p>
        </div>
      </div>
    </div>
  )
}
