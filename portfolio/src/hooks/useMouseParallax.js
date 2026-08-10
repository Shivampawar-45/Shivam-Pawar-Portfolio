import { useEffect, useRef } from 'react'

/**
 * Applies a subtle mouse-follow transform to the element behind the
 * returned ref, imperatively (direct style mutation, rAF-throttled) so
 * it never triggers a React re-render on every mousemove. Used only for
 * the ambient background layer — never on real content.
 *
 * Skips entirely on touch devices and when the OS requests reduced
 * motion, since a mouse-follow effect is a pure decorative extra with
 * no touch equivalent and no accessibility value.
 */
export function useMouseParallax(strength = 12) {
  const ref = useRef(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return undefined

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isTouchDevice = window.matchMedia('(pointer: coarse)').matches
    if (prefersReducedMotion || isTouchDevice) return undefined

    let frame = null

    const handleMouseMove = (event) => {
      const x = (event.clientX / window.innerWidth - 0.5) * 2 // -1 to 1
      const y = (event.clientY / window.innerHeight - 0.5) * 2

      if (frame) cancelAnimationFrame(frame)
      frame = requestAnimationFrame(() => {
        el.style.transform = `translate3d(${(x * strength).toFixed(2)}px, ${(y * strength).toFixed(2)}px, 0)`
      })
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      if (frame) cancelAnimationFrame(frame)
    }
  }, [strength])

  return ref
}
