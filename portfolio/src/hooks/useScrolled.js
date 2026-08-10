import { useEffect, useState } from 'react'

/**
 * Tracks whether the page has scrolled past `threshold` px. Used by the
 * Navbar to switch from a transparent surface to a blurred one once the
 * user leaves the top of the page.
 */
export function useScrolled(threshold = 20) {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > threshold)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [threshold])

  return scrolled
}
