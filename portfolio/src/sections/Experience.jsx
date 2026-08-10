import { motion } from 'framer-motion'
import { CheckCircle2, MapPin, Calendar } from 'lucide-react'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { experience } from '../data/experience'
import { MOTION, ICON_SIZE, DURATION, EASE } from '../utils/tokens'

/**
 * Vertical timeline of work experience. Currently a single entry (the
 * AnvistarIT internship) — built to render N entries if more are added
 * to data/experience.js, with no component changes required.
 */
function Experience() {
  return (
    <Section
      id="experience"
      eyebrow="Experience"
      title="Professional Experience"
      subtitle="Hands-on time building and shipping real features as part of a Java Full Stack team."
      containerWidth="narrow"
    >
      <ol className="flex flex-col gap-10">
        {experience.map((role, index) => (
          <motion.li
            key={role.id}
            className="relative pl-10"
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: DURATION.slow, ease: EASE.out }}
          >
            {/* Timeline marker */}
            <motion.span
              className="absolute left-0 top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-accent shadow-glow"
              initial={{ scale: 0 }}
              whileInView={{ scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: DURATION.base, ease: EASE.out, delay: 0.15 }}
              aria-hidden="true"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-white" />
            </motion.span>
            {index < experience.length - 1 && (
              <motion.span
                className="absolute left-[7px] top-6 bottom-[-2.5rem] w-px origin-top bg-border"
                initial={{ scaleY: 0 }}
                whileInView={{ scaleY: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: DURATION.slower, ease: EASE.standard, delay: 0.2 }}
                aria-hidden="true"
              />
            )}

            <Card variant="elevated" className="border-l-2 border-l-accent">
              <header className="flex flex-col gap-1.5">
                <h3 className="font-display text-heading-sm font-bold text-text">
                  {role.role}
                </h3>
                <p className="text-body-lg font-semibold text-accent-soft">{role.company}</p>
                <div className="flex flex-wrap items-center gap-x-5 gap-y-1 pt-1 text-body-sm text-text-muted">
                  <span className="flex items-center gap-1.5">
                    <Calendar size={ICON_SIZE.sm} aria-hidden="true" />
                    {role.period}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <MapPin size={ICON_SIZE.sm} aria-hidden="true" />
                    {role.location}
                  </span>
                </div>
              </header>

              <ul className="mt-6 flex flex-col gap-3">
                {role.responsibilities.map((point) => (
                  <li key={point} className="flex items-start gap-2.5 text-body text-text-muted">
                    <CheckCircle2
                      size={ICON_SIZE.sm}
                      className="mt-0.5 shrink-0 text-accent-soft"
                      aria-hidden="true"
                    />
                    {point}
                  </li>
                ))}
              </ul>

              <div className="mt-6 border-t border-border pt-5">
                <p className="mb-3 text-body-sm font-medium text-text-muted">Technologies</p>
                <motion.div
                  className="flex flex-wrap gap-2"
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.5 }}
                  variants={MOTION.stagger}
                >
                  {role.technologies.map((tech) => (
                    <motion.div key={tech} variants={MOTION.fadeIn}>
                      <Badge variant="accent">{tech}</Badge>
                    </motion.div>
                  ))}
                </motion.div>
              </div>
            </Card>
          </motion.li>
        ))}
      </ol>
    </Section>
  )
}

export default Experience
