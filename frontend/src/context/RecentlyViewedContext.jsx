import { createContext, useCallback, useContext, useEffect, useState } from 'react'

const KEY = 'pe_recent_v1'
const RecentlyViewedContext = createContext(null)

function read() {
  try {
    const raw = localStorage.getItem(KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function RecentlyViewedProvider({ children }) {
  const [ids, setIds] = useState(() => read())

  useEffect(() => {
    localStorage.setItem(KEY, JSON.stringify(ids))
  }, [ids])

  const push = useCallback((id) => {
    setIds((prev) => [id, ...prev.filter((x) => x !== id)].slice(0, 8))
  }, [])

  return <RecentlyViewedContext.Provider value={{ ids, push }}>{children}</RecentlyViewedContext.Provider>
}

export function useRecentlyViewed() {
  const ctx = useContext(RecentlyViewedContext)
  if (!ctx) throw new Error('useRecentlyViewed must be used within provider')
  return ctx
}
