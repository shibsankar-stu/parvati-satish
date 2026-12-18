import { useState } from 'react'

const FALLBACK =
  'data:image/svg+xml;utf8,' +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect fill="#F4EBE0" width="400" height="300"/><text x="50%" y="50%" dominant-baseline="middle" text-anchor="middle" fill="#7C6B5A" font-family="Georgia" font-size="18">Parvati Enterprise</text></svg>`
  )

export default function ImageWithFallback({ src, alt, className = '', ...props }) {
  const [failed, setFailed] = useState(false)
  return (
    <img
      src={failed || !src ? FALLBACK : src}
      alt={alt}
      className={className}
      onError={() => setFailed(true)}
      loading="lazy"
      {...props}
    />
  )
}
