'use client'

import { useEffect } from 'react'

export default function EnregistrerPwa() {
  useEffect(() => {
    if (process.env.NODE_ENV !== 'production') return
    if (typeof window === 'undefined' || !('serviceWorker' in navigator)) return
    const enregistrer = () => {
      navigator.serviceWorker.register('/sw.js', { scope: '/', updateViaCache: 'none' }).catch(() => {})
    }
    if (document.readyState === 'complete') enregistrer()
    else {
      window.addEventListener('load', enregistrer, { once: true })
      return () => window.removeEventListener('load', enregistrer)
    }
  }, [])

  return null
}
