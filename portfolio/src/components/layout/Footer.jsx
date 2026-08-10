import { motion } from 'framer-motion'
import { Link as ScrollLink } from 'react-scroll'
import { ArrowUp } from 'lucide-react'
import Container from '../ui/Container'
import SocialIcons from '../ui/SocialIcons'
import { NAV_LINKS, SITE } from '../../constants'
import { ICON_SIZE, MOTION } from '../../utils/tokens'

function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-border">
      <Container>
        <motion.div
          className="flex flex-col gap-10 py-16"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={MOTION.fadeUp}
        >
          <div className="flex flex-col justify-between gap-10 sm:flex-row">
            <div className="flex flex-col gap-3">
              <ScrollLink
                to="home"
                smooth
                duration={500}
                offset={-80}
                className="cursor-pointer font-display text-heading-sm font-bold text-text"
              >
                Shivam<span className="text-accent-soft">.</span>
              </ScrollLink>
              <p className="max-w-xs text-body-sm text-text-muted">{SITE.role}</p>
            </div>

            <nav aria-label="Footer">
              <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-1">
                {NAV_LINKS.map((link) => (
                  <li key={link.id}>
                    <ScrollLink
                      to={link.id}
                      smooth
                      duration={500}
                      offset={-80}
                      className="cursor-pointer text-body-sm text-text-muted transition-colors duration-[250ms] ease-standard hover:text-text"
                    >
                      {link.label}
                    </ScrollLink>
                  </li>
                ))}
              </ul>
            </nav>

            <SocialIcons size="sm" />
          </div>

          <div className="flex flex-col items-center justify-between gap-4 border-t border-border pt-8 sm:flex-row">
            <p className="text-body-sm text-text-muted">
              © {year} {SITE.name}. All rights reserved.
            </p>

            <ScrollLink
              to="home"
              smooth
              duration={500}
              offset={-80}
              className="group flex cursor-pointer items-center gap-2 rounded-md text-body-sm text-text-muted transition-colors duration-[250ms] ease-standard hover:text-text"
              aria-label="Back to top of page"
            >
              Back to top
              <ArrowUp
                size={ICON_SIZE.sm}
                className="transition-transform duration-[250ms] ease-standard group-hover:-translate-y-1"
                aria-hidden="true"
              />
            </ScrollLink>
          </div>
        </motion.div>
      </Container>
    </footer>
  )
}

export default Footer
