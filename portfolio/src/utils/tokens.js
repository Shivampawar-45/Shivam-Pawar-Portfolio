/**
 * JS-side design tokens.
 *
 * CSS-expressible tokens (color, radius, shadow, type scale, container
 * widths) live in src/index.css as @theme variables, since Tailwind turns
 * those into real utility classes. The values here are the ones that must
 * exist as plain JS — Framer Motion props, icon component `size` props,
 * and z-index numbers — kept deliberately in sync with the CSS `--ease-*`
 * tokens so every animation on the site (CSS transition or Framer Motion)
 * shares the same motion language.
 */

/** Duration in seconds, for Framer Motion `transition.duration`. */
export const DURATION = {
  fast: 0.15,
  base: 0.25,
  slow: 0.5,
  slower: 0.8,
}

/**
 * Cubic-bezier curves, for Framer Motion `transition.ease`. Mirrors the
 * `--ease-*` custom properties in index.css so CSS transitions (hover
 * states) and Framer Motion animations (page/scroll reveals) decelerate
 * and accelerate identically.
 */
export const EASE = {
  standard: [0.4, 0, 0.2, 1],
  out: [0.16, 1, 0.3, 1],
  inOut: [0.45, 0, 0.55, 1],
}

/**
 * Shared Framer Motion variants. Sections and cards should import these
 * rather than writing their own initial/animate objects, so a scroll
 * reveal looks and feels identical whether it's the Hero or the Footer.
 */
export const MOTION = {
  fadeUp: {
    hidden: { opacity: 0, y: 24 },
    visible: { opacity: 1, y: 0, transition: { duration: DURATION.slow, ease: EASE.out } },
  },
  /** Slides in from the right while fading in — used for the Hero portrait. */
  fadeRight: {
    hidden: { opacity: 0, x: 32 },
    visible: { opacity: 1, x: 0, transition: { duration: DURATION.slower, ease: EASE.out } },
  },
  fadeIn: {
    hidden: { opacity: 0 },
    visible: { opacity: 1, transition: { duration: DURATION.slow, ease: EASE.standard } },
  },
  scaleIn: {
    hidden: { opacity: 0, scale: 0.96 },
    visible: { opacity: 1, scale: 1, transition: { duration: DURATION.base, ease: EASE.out } },
  },
  /** Applied to a parent to stagger its children's fadeUp/fadeIn/scaleIn. */
  stagger: {
    visible: { transition: { staggerChildren: 0.08 } },
  },
}

/**
 * Semantic z-index layers, expressed as Tailwind classes. Any element
 * that needs to sit above page content should pull from here instead of
 * an ad-hoc `z-[73]` — this is the full stack, back to front.
 */
export const Z_INDEX = {
  base: 'z-0',
  navbar: 'z-40',
  mobileMenu: 'z-50',
  overlay: 'z-40',
  modal: 'z-50',
  toast: 'z-[60]',
}

/**
 * Icon sizes in px, for react-icons / lucide-react `size` props (these
 * libraries take a number, not a CSS class, so this can't live in
 * index.css). Keep icon usage to one of these three sizes everywhere.
 */
export const ICON_SIZE = {
  sm: 16,
  md: 20,
  lg: 24,
}
