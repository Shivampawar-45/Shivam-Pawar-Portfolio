import { motion } from 'framer-motion'
import { cn } from '../../utils/cn'
import { DURATION, EASE } from '../../utils/tokens'

const VARIANTS = {
  /** Flat surface, static — stat blocks, list rows. */
  default: 'bg-surface border border-border shadow-card',
  /** Static but visually raised — pull-quotes, featured summaries. */
  elevated: 'bg-surface border border-border shadow-elevated',
  /** Static state matches `default`, but lifts and highlights on hover —
   *  project cards, skill cards, anything clickable or hoverable. */
  interactive: 'bg-surface border border-border shadow-card hover:border-accent-soft/40 hover:bg-surface-hover hover:shadow-elevated',
}

/**
 * Base surface used by every card-shaped block on the site (skills,
 * projects, timeline entries, stats). The `variant` prop is the only
 * thing that should change between uses — spacing, radius, and motion
 * stay identical so cards read as one family from Hero to Footer.
 */
function Card({ children, variant = 'interactive', className = '', ...rest }) {
  return (
    <motion.div
      className={cn(
        'rounded-lg p-6 transition-colors duration-[250ms] ease-standard',
        VARIANTS[variant],
        className
      )}
      whileHover={variant === 'interactive' ? { y: -4 } : undefined}
      transition={{ duration: DURATION.fast, ease: EASE.out }}
      {...rest}
    >
      {children}
    </motion.div>
  )
}

export default Card
