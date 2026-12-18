import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { STORAGE_KEYS, SHIPPING } from '../config'
import { useToast } from './ToastContext'

const CartContext = createContext(null)

function readCart() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.cart)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => readCart())
  const [drawerOpen, setDrawerOpen] = useState(false)
  const toast = useToast()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(items))
  }, [items])

  const addItem = (product, quantity = 1) => {
    if (!product || product.stock <= 0) {
      toast.error('This product is currently out of stock.')
      return
    }
    let added = true
    setItems((prev) => {
      const existing = prev.find((i) => i.id === product.id)
      const nextQty = (existing?.quantity || 0) + quantity
      if (nextQty > product.stock) {
        added = false
        return prev
      }
      if (existing) {
        return prev.map((i) => (i.id === product.id ? { ...i, quantity: nextQty } : i))
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          price: product.price,
          originalPrice: product.originalPrice,
          image: product.images?.[0] || product.image,
          category: product.category,
          sku: product.sku,
          stock: product.stock,
          quantity,
        },
      ]
    })
    if (!added) {
      toast.error(`Only ${product.stock} units available.`)
      return
    }
    toast.success(`${product.name} added to cart`)
    setDrawerOpen(true)
  }

  const removeItem = (id) => {
    setItems((prev) => prev.filter((i) => i.id !== id))
    toast.info('Item removed from cart')
  }

  const updateQty = (id, quantity) => {
    setItems((prev) =>
      prev
        .map((i) => {
          if (i.id !== id) return i
          const qty = Math.max(1, Math.min(i.stock || 99, quantity))
          return { ...i, quantity: qty }
        })
        .filter((i) => i.quantity > 0)
    )
  }

  const clearCart = () => {
    setItems([])
  }

  const totals = useMemo(() => {
    const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0)
    const shipping = subtotal === 0 || subtotal >= SHIPPING.freeAbove ? 0 : SHIPPING.standard
    return { subtotal, shipping, total: subtotal + shipping, count: items.reduce((n, i) => n + i.quantity, 0) }
  }, [items])

  const value = {
    items,
    totals,
    drawerOpen,
    setDrawerOpen,
    addItem,
    removeItem,
    updateQty,
    clearCart,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export function useCart() {
  const ctx = useContext(CartContext)
  if (!ctx) throw new Error('useCart must be used within CartProvider')
  return ctx
}
