import { useState } from 'react'
import { Link as ScrollLink } from 'react-scroll'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X, Download } from 'lucide-react'
import Container from '../ui/Container'
import Button from '../ui/Button'
import { NAV_LINKS, RESUME_URL } from '../../constants'
import { useScrolled } from '../../hooks/useScrolled'
import { useActiveSection } from '../../hooks/useActiveSection'
import { Z_INDEX, DURATION, EASE } from '../../utils/tokens'
import { cn } from '../../utils/cn'

const scrollLinkProps = { smooth: true, duration: 500, offset: -80 }
const NAV_IDS = NAV_LINKS.map((link) => link.id)

/**
 * Sticky, full-width nav. Transparent over the top of the page, switches
 * to a blurred surface once scrolled. Desktop shows inline links with an
 * animated active-section underline (IntersectionObserver-driven, see
 * useActiveSection, rather than react-scroll's built-in spy) plus a
 * resume button; below `lg` it collapses into a toggled menu panel.
 */
function Navbar() {
  const scrolled = useScrolled(20)
  const activeId = useActiveSection(NAV_IDS)
  const [isOpen, setIsOpen] = useState(false)

  const closeMenu = () => setIsOpen(false)

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0',
        Z_INDEX.navbar,
        'transition-colors duration-[250ms] ease-standard',
        scrolled ? 'glass border-b border-border' : 'border-b border-transparent bg-transparent'
      )}
    >
      <Container>
        <nav className="flex h-20 items-center justify-between" aria-label="Primary">
          <ScrollLink
            to="home"
            {...scrollLinkProps}
            className="cursor-pointer font-display text-heading-sm font-bold text-text"
          >
            Portfolio<span className="text-accent-soft"></span>
          </ScrollLink>

          {/* Desktop nav */}
          <ul className="hidden items-center gap-8 lg:flex">
            {NAV_LINKS.filter((link) => link.id !== 'home').map((link) => {
              const isActive = activeId === link.id
              return (
                <li key={link.id} className="group relative py-1">
                  <ScrollLink
                    to={link.id}
                    {...scrollLinkProps}
                    className={cn(
                      'cursor-pointer text-body-sm font-medium transition-colors duration-[250ms] ease-standard',
                      isActive ? 'text-text' : 'text-text-muted hover:text-text'
                    )}
                  >
                    {link.label}
                  </ScrollLink>

                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-underline"
                      className="absolute -bottom-1 left-0 right-0 h-0.5 rounded-full bg-accent-soft"
                      transition={{ duration: DURATION.base, ease: EASE.out }}
                    />
                  ) : (
                    <span
                      className="absolute -bottom-1 left-0 right-0 h-0.5 origin-left scale-x-0 rounded-full bg-text-muted/40 transition-transform duration-[250ms] ease-standard group-hover:scale-x-100"
                      aria-hidden="true"
                    />
                  )}
                </li>
              )
            })}
          </ul>

          <div className="hidden lg:block">
            <Button href={RESUME_URL} download variant="secondary" size="sm" icon={Download}>
              Resume
            </Button>
          </div>

          {/* Mobile toggle */}
          <button
            type="button"
            className="flex h-10 w-10 items-center justify-center rounded-md text-text transition-colors duration-[250ms] ease-standard hover:bg-surface lg:hidden"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={isOpen}
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? <X size={24} aria-hidden="true" /> : <Menu size={24} aria-hidden="true" />}
          </button>
        </nav>
      </Container>

      {/* Mobile menu panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: DURATION.base, ease: EASE.standard }}
            className="overflow-hidden border-b border-border bg-background/98 backdrop-blur-xl lg:hidden"
          >
            <Container>
              <ul className="flex flex-col gap-1 py-6">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <ScrollLink
                      to={link.id}
                      {...scrollLinkProps}
                      onClick={closeMenu}
                      className={cn(
                        'block cursor-pointer rounded-md px-3 py-3 text-body font-medium transition-colors duration-[250ms] ease-standard hover:bg-surface hover:text-text',
                        activeId === link.id ? 'text-text' : 'text-text-muted'
                      )}
                    >
                      {link.label}
                    </ScrollLink>
                  </li>
                ))}
                <li className="mt-2">
                  <Button
                    href={RESUME_URL}
                    download
                    variant="primary"
                    size="md"
                    icon={Download}
                    className="w-full"
                    onClick={closeMenu}
                  >
                    Download Resume
                  </Button>
                </li>
              </ul>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}

export default Navbar
