import { motion } from 'framer-motion'
import { useMouseParallax } from '../../hooks/useMouseParallax'
import { cn } from '../../utils/cn'

/**
 * A handful of extremely low-opacity technical symbols, scattered by
 * percentage position so they scale with any viewport. These are part
 * of the environment, not content — screen readers skip this whole
 * layer via aria-hidden on the root.
 */
const FLOATING_SYMBOLS = [
  { text: '</>', top: '14%', left: '7%', size: 'text-4xl', duration: 12, delay: 0 },
  { text: '{ }', top: '70%', left: '5%', size: 'text-3xl', duration: 14, delay: 1.5 },
  { text: '01', top: '20%', left: '91%', size: 'text-2xl', duration: 11, delay: 0.8 },
  { text: 'Java', top: '80%', left: '88%', size: 'text-xl', duration: 15, delay: 2.2 },
  { text: 'React', top: '48%', left: '2%', size: 'text-lg', duration: 13, delay: 3 },
  { text: 'SQL', top: '88%', left: '48%', size: 'text-lg', duration: 12.5, delay: 1.1 },
]

/**
 * Site-wide ambient backdrop: soft breathing gradient blobs, a barely-
 * visible engineering grid, a layered dot/star field, and a few
 * floating tech symbols — plus a very subtle mouse-parallax drift on
 * the whole layer. Mounted once in Layout, `fixed` behind everything,
 * so the same visual language continues unbroken from Hero to Footer
 * instead of resetting at each section boundary.
 *
 * Everything here is transform/opacity only (no layout-triggering
 * properties), `pointer-events-none` throughout, and respects
 * prefers-reduced-motion — Framer Motion loops via the app-wide
 * <MotionConfig reducedMotion="user">, the CSS grid-drift keyframe via
 * the global prefers-reduced-motion media query in index.css, and the
 * mouse parallax via its own explicit check in useMouseParallax.
 */
function AmbientBackground() {
  const parallaxRef = useMouseParallax(14)

  return (
    <div
      ref={parallaxRef}
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden transition-transform duration-300 ease-out will-change-transform"
      aria-hidden="true"
    >
      {/* Layered dot field — two densities/sizes for a sense of depth */}
      <div
        className="absolute inset-0 opacity-[0.09]"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1px, transparent 1px)',
          backgroundSize: '26px 26px',
          color: 'var(--color-text)',
        }}
      />
      <div
        className="absolute inset-0 opacity-[0.08]"
        style={{
          backgroundImage: 'radial-gradient(currentColor 1.5px, transparent 1.5px)',
          backgroundSize: '68px 68px',
          backgroundPosition: '18px 18px',
          color: 'var(--color-accent-soft)',
        }}
      />

      {/* Barely-visible engineering grid, very slow drift */}
      <div
        className="animate-grid-drift absolute inset-0 opacity-[0.07]"
        style={{
          backgroundImage:
            'linear-gradient(currentColor 1px, transparent 1px), linear-gradient(90deg, currentColor 1px, transparent 1px)',
          backgroundSize: '64px 64px',
          color: 'var(--color-border)',
        }}
      />

      {/* Large soft ambient gradient blobs — slow independent breathing/drift */}
      <motion.div
        className="absolute -left-20 -top-10 h-[40rem] w-[40rem] rounded-full bg-accent/30 blur-[120px]"
        animate={{ x: [0, 30, 0], y: [0, 20, 0], opacity: [0.6, 0.9, 0.6] }}
        transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
      />
      <motion.div
        className="absolute -right-24 top-[10%] h-[36rem] w-[36rem] rounded-full bg-accent-soft/25 blur-[120px]"
        animate={{ x: [0, -25, 0], y: [0, -15, 0], opacity: [0.5, 0.8, 0.5] }}
        transition={{ duration: 22, repeat: Infinity, ease: 'easeInOut', delay: 3 }}
      />
      <motion.div
        className="absolute bottom-[-10%] left-[20%] h-[34rem] w-[34rem] rounded-full bg-accent/20 blur-[120px]"
        animate={{ x: [0, 20, 0], y: [0, -20, 0], opacity: [0.4, 0.7, 0.4] }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut', delay: 6 }}
      />
      <motion.div
        className="absolute right-[10%] bottom-[5%] h-[26rem] w-[26rem] rounded-full bg-accent-soft/15 blur-[110px]"
        animate={{ x: [0, -18, 0], y: [0, 14, 0], opacity: [0.35, 0.6, 0.35] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut', delay: 4.5 }}
      />

      {/* Floating tech symbols — environment texture, not readable content */}
      {FLOATING_SYMBOLS.map((sym) => (
        <motion.span
          key={sym.text + sym.top}
          className={cn(
            'absolute hidden select-none font-display font-bold text-accent-soft/[0.14] blur-[0.5px] sm:block',
            sym.size
          )}
          style={{ top: sym.top, left: sym.left }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: sym.duration, repeat: Infinity, ease: 'easeInOut', delay: sym.delay }}
        >
          {sym.text}
        </motion.span>
      ))}
    </div>
  )
}

export default AmbientBackground
