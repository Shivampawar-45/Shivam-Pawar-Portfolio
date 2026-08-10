import { motion } from 'framer-motion'
import { ExternalLink } from 'lucide-react'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { certifications } from '../data/certifications'
import { MOTION, ICON_SIZE } from '../utils/tokens'

/**
 * Certifications / training grid. Fully data-driven from
 * data/certifications.js — adding an entry means adding one object
 * there, nothing here changes.
 */
function Certifications() {
  return (
    <Section
      id="certifications"
      eyebrow="Certifications"
      title="Training & Achievements"
      subtitle="Courses and a competition that rounded out my hands-on coursework."
    >
      <motion.ul
        className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={MOTION.stagger}
      >
        {certifications.map((cert) => (
          <motion.li key={cert.id} variants={MOTION.fadeUp}>
            <Card variant="interactive" className="group flex h-full flex-col gap-4">
              <span className="flex h-11 w-11 items-center justify-center rounded-md bg-accent/10 text-accent-soft transition-all duration-[250ms] ease-standard group-hover:-translate-y-0.5 group-hover:scale-110">
                <cert.icon size={ICON_SIZE.md} aria-hidden="true" />
              </span>

              <div className="flex-1">
                <h3 className="font-display text-body-lg font-semibold text-text">
                  {cert.title}
                </h3>
                {cert.issuer && (
                  <p className="mt-1 text-body-sm text-text-muted">{cert.issuer}</p>
                )}
              </div>

              <Badge variant="default" className="self-start">
                {cert.category}
              </Badge>

              {cert.credentialUrl ? (
                <Button
                  href={cert.credentialUrl}
                  variant="secondary"
                  size="sm"
                  icon={ExternalLink}
                  className="mt-1 self-start"
                  aria-label={`View certificate for ${cert.title}`}
                >
                  View Certificate
                </Button>
              ) : (
                <Button
                  variant="secondary"
                  size="sm"
                  icon={ExternalLink}
                  disabled
                  className="mt-1 self-start"
                  aria-label={`Certificate link for ${cert.title} is not yet available`}
                >
                  Certificate — Coming Soon
                </Button>
              )}
            </Card>
          </motion.li>
        ))}
      </motion.ul>
    </Section>
  )
}

export default Certifications
