import { motion } from 'framer-motion'
import { socialLinks } from '../../data/social'
import { cn } from '../../utils/cn'
import { ICON_SIZE, MOTION } from '../../utils/tokens'

const WRAPPER_SIZES = {
  sm: 'h-9 w-9',
  md: 'h-11 w-11',
}

/**
 * Renders the social links from data/social.js as icon buttons. Used in
 * the Hero, Contact section, and Footer — adding or removing a platform
 * only requires editing data/social.js.
 *
 * The list and each item carry `variants` (not their own initial/animate),
 * so they quietly render in their default state when used standalone
 * (Footer, Contact) but automatically pick up and individually stagger
 * within an ancestor's stagger orchestration (the Hero) — same pattern
 * used by the Contact info-card list.
 */
function SocialIcons({ size = 'md', className = '' }) {
  const iconPx = size === 'sm' ? ICON_SIZE.sm : ICON_SIZE.md

  return (
    <motion.ul className={cn('flex items-center gap-3', className)} variants={MOTION.stagger}>
      {socialLinks.map(({ id, label, url, icon: Icon }) => (
        <motion.li key={id} variants={MOTION.fadeIn}>
          <a
            href={url}
            target={url.startsWith('http') ? '_blank' : undefined}
            rel={url.startsWith('http') ? 'noopener noreferrer' : undefined}
            aria-label={label}
            className={cn(
              WRAPPER_SIZES[size],
              'flex items-center justify-center rounded-full border border-border bg-surface text-text-muted transition-all duration-[250ms] ease-standard hover:border-accent-soft/50 hover:text-accent-soft hover:-translate-y-0.5'
            )}
          >
            <Icon size={iconPx} aria-hidden="true" />
          </a>
        </motion.li>
      ))}
    </motion.ul>
  )
}

export default SocialIcons
