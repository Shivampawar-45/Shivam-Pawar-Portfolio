import { useEffect, useState } from 'react'

/**
 * Tracks which section id is currently "active" (i.e. the one the
 * person is reading) using IntersectionObserver rather than manual
 * scroll-position math. Powers the Navbar's active-link indicator.
 *
 * The rootMargin shrinks the observed viewport to a thin band just
 * below the fixed navbar, so a section is only marked active once it's
 * genuinely the one in focus — this avoids the classic off-by-one lag
 * you get from naive scrollY + offset comparisons.
 */
export function useActiveSection(ids) {
  const [activeId, setActiveId] = useState(ids[0])

  useEffect(() => {
    const elements = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (elements.length === 0) return undefined

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveId(entry.target.id)
          }
        })
      },
      { rootMargin: '-45% 0px -50% 0px', threshold: 0 }
    )

    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [ids])

  return activeId
}
