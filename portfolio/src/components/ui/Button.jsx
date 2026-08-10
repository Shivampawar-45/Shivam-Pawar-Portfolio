import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { cn } from '../../utils/cn'
import { ICON_SIZE, DURATION, EASE } from '../../utils/tokens'

const VARIANTS = {
  primary: 'bg-accent text-white shadow-glow hover:bg-accent-soft',
  secondary: 'bg-surface text-text border border-border hover:border-accent-soft/60 hover:bg-surface-hover',
  ghost: 'text-text-muted hover:text-text hover:bg-surface',
  outline: 'bg-transparent text-text border border-accent-soft/50 hover:bg-accent/10 hover:border-accent-soft',
}

const SIZES = {
  sm: 'px-4 py-2 text-caption',
  md: 'px-6 py-3 text-body-sm',
  lg: 'px-8 py-4 text-body',
}

const baseClasses =
  'inline-flex items-center justify-center gap-2 rounded-md font-semibold ' +
  'transition-colors duration-[250ms] ease-standard cursor-pointer ' +
  'focus-visible:outline-2 focus-visible:outline-accent-soft ' +
  'disabled:cursor-not-allowed disabled:opacity-50'

// A subtle, uniform press/hover feel shared by every Button everywhere
// on the site — this one tap target is what makes every CTA, the
// Resume button, and the Contact form submit all feel consistent.
const tapHover = {
  whileHover: { scale: 1.025 },
  whileTap: { scale: 0.975 },
  transition: { duration: DURATION.fast, ease: EASE.out },
}

const MotionScrollLink = motion.create(ScrollLink)

/**
 * One Button for every button-like affordance in the app.
 *
 * Variants: primary (main CTA), secondary (surface, bordered), ghost
 * (text-only), outline (transparent with accent border).
 *
 * - Pass `to` (a section id) for an in-page smooth-scroll link.
 * - Pass `href` for a normal/external link (opens in a new tab unless
 *   `target` is overridden).
 * - Omit both for a plain <button> and provide `onClick`.
 */
function Button({
  children,
  to,
  href,
  onClick,
  type = 'button',
  variant = 'primary',
  size = 'md',
  icon: Icon,
  iconPosition = 'left',
  className = '',
  disabled = false,
  ...rest
}) {
  const classes = cn(baseClasses, VARIANTS[variant], SIZES[size], className)

  const content = (
    <>
      {Icon && iconPosition === 'left' && <Icon size={ICON_SIZE.sm} aria-hidden="true" />}
      {children}
      {Icon && iconPosition === 'right' && <Icon size={ICON_SIZE.sm} aria-hidden="true" />}
    </>
  )

  // Disabled buttons don't get the hover/tap motion — nothing to press.
  const motionProps = disabled ? {} : tapHover

  if (to) {
    return (
      <MotionScrollLink
        to={to}
        smooth
        duration={500}
        offset={-80}
        className={classes}
        role="button"
        tabIndex={0}
        {...motionProps}
        {...rest}
      >
        {content}
      </MotionScrollLink>
    )
  }

  if (href) {
    const isExternal = href.startsWith('http')
    return (
      <motion.a
        href={href}
        className={classes}
        target={isExternal ? '_blank' : undefined}
        rel={isExternal ? 'noopener noreferrer' : undefined}
        {...motionProps}
        {...rest}
      >
        {content}
      </motion.a>
    )
  }

  return (
    <motion.button
      type={type}
      onClick={onClick}
      className={classes}
      disabled={disabled}
      {...motionProps}
      {...rest}
    >
      {content}
    </motion.button>
  )
}

export default Button
