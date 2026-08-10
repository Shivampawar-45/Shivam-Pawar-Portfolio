import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { DURATION, EASE } from '../../utils/tokens'

const SIZES = {
  md: 'h-56 w-56 sm:h-64 sm:w-64',
  lg: 'h-64 w-64 sm:h-80 sm:w-80 lg:h-96 lg:w-96',
}

/**
 * Circular profile photo frame — border, shadow, and sizing all come
 * from the design tokens. Hovering adds a soft accent glow ring and a
 * slight scale; `floating` (off by default) adds a very gentle,
 * continuous vertical drift for use in the Hero specifically. Both
 * respect prefers-reduced-motion automatically via the app-wide
 * <MotionConfig reducedMotion="user"> in Layout.
 */
function ProfileImage({ src, alt, size = 'lg', floating = false, className = '' }) {
  return (
    <motion.div
      className="inline-block rounded-full"
      animate={floating ? { y: [0, -10, 0] } : undefined}
      transition={
        floating ? { duration: 5, repeat: Infinity, ease: 'easeInOut' } : undefined
      }
    >
      <motion.div
        className={cn(
          'overflow-hidden rounded-full border border-border shadow-elevated',
          SIZES[size],
          className
        )}
        whileHover={{ scale: 1.03, boxShadow: '0 0 0 4px rgb(96 165 250 / 0.35)' }}
        transition={{ duration: DURATION.base, ease: EASE.out }}
      >
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          width={640}
          height={640}
          className="h-full w-full object-cover"
        />
      </motion.div>
    </motion.div>
  )
}

export default ProfileImage
