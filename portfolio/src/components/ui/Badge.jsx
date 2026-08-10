import { cn } from '../../utils/cn'

const VARIANTS = {
  default: 'bg-surface text-text-muted border border-border hover:border-accent-soft/40 hover:text-text',
  accent: 'bg-accent/10 text-accent-soft border border-accent/30 hover:bg-accent/20 hover:border-accent/50',
}

/**
 * Small pill used for skills, tech-stack tags, and any other short label.
 * Radius, spacing, and type all come from the shared token set so a
 * badge in the Skills section matches one in a Project card exactly.
 */
function Badge({ children, variant = 'default', className = '' }) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-sm px-3 py-1 text-body-sm font-medium transition-colors duration-[250ms] ease-standard',
        VARIANTS[variant],
        className
      )}
    >
      {children}
    </span>
  )
}

export default Badge
