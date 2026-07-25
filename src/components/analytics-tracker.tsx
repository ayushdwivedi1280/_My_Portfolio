"use client"
import { useEffect } from 'react'
import { usePathname } from 'next/navigation'

export function AnalyticsTracker() {
  const pathname = usePathname()

  useEffect(() => {
    if (!pathname) return
    // Don't track admin pages to keep analytics clean
    if (pathname.startsWith('/admin')) return

    fetch('/api/track', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ path: pathname }),
    }).catch(console.error) // Silent fail
  }, [pathname])

  return null
}
