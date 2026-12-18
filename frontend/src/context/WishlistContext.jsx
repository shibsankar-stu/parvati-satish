import { createContext, useContext, useEffect, useState } from 'react'
import { STORAGE_KEYS } from '../config'
import { useToast } from './ToastContext'

const WishlistContext = createContext(null)

function readList() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.wishlist)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function WishlistProvider({ children }) {
  const [ids, setIds] = useState(() => readList())
  const toast = useToast()

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(ids))
  }, [ids])

  const has = (id) => ids.includes(id)

  const toggle = (product) => {
    setIds((prev) => {
      if (prev.includes(product.id)) {
        toast.info('Removed from wishlist')
        return prev.filter((x) => x !== product.id)
      }
      toast.success('Saved to wishlist')
      return [...prev, product.id]
    })
  }

  return (
    <WishlistContext.Provider value={{ ids, has, toggle }}>
      {children}
    </WishlistContext.Provider>
  )
}

export function useWishlist() {
  const ctx = useContext(WishlistContext)
  if (!ctx) throw new Error('useWishlist must be used within WishlistProvider')
  return ctx
}
