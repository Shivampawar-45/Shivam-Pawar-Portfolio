import { motion } from 'framer-motion'
import { GraduationCap, Calendar, MapPin } from 'lucide-react'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { education } from '../data/education'
import { ICON_SIZE } from '../utils/tokens'
import { cn } from '../utils/cn'

/**
 * Vertical education timeline, most recent first. The `level: 'primary'`
 * entry (B.Tech) renders visually stronger — larger card, accent
 * border, bigger timeline marker, and a text-based "Highest
 * Qualification" badge so the hierarchy isn't communicated by color
 * alone. Fully data-driven from data/education.js.
 */
function Education() {
  return (
    <Section
      id="education"
      eyebrow="Education"
      title="Academic background"
      containerWidth="narrow"
    >
      <ol className="flex flex-col gap-8">
        {education.map((item, index) => {
          const isPrimary = item.level === 'primary'

          return (
            <motion.li
              key={item.id}
              className="relative pl-10"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 }}
            >
              {/* Timeline marker */}
              <motion.span
                className={cn(
                  'absolute left-0 top-1.5 flex items-center justify-center rounded-full',
                  isPrimary ? 'h-4 w-4 bg-accent shadow-glow' : 'h-3 w-3 bg-border'
                )}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1], delay: index * 0.1 + 0.15 }}
                aria-hidden="true"
              >
                {isPrimary && <span className="h-1.5 w-1.5 rounded-full bg-white" />}
              </motion.span>
              {index < education.length - 1 && (
                <motion.span
                  className={cn(
                    'absolute w-px origin-top bg-border',
                    isPrimary ? 'left-[7px] top-6 bottom-[-2rem]' : 'left-[5px] top-5 bottom-[-2rem]'
                  )}
                  initial={{ scaleY: 0 }}
                  whileInView={{ scaleY: 1 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1], delay: index * 0.1 + 0.2 }}
                  aria-hidden="true"
                />
              )}

              <Card
                variant={isPrimary ? 'elevated' : 'default'}
                className={cn(isPrimary && 'border-l-2 border-l-accent')}
              >
                <div className="flex items-start gap-4">
                  <span
                    className={cn(
                      'flex shrink-0 items-center justify-center rounded-md',
                      isPrimary
                        ? 'h-12 w-12 bg-accent/15 text-accent-soft'
                        : 'h-10 w-10 bg-surface-hover text-text-muted'
                    )}
                  >
                    <GraduationCap size={isPrimary ? ICON_SIZE.lg : ICON_SIZE.md} aria-hidden="true" />
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3
                        className={cn(
                          'font-display font-semibold text-text',
                          isPrimary ? 'text-heading-sm' : 'text-body-lg'
                        )}
                      >
                        {item.degree}
                      </h3>
                      {isPrimary && <Badge variant="accent">Highest Qualification</Badge>}
                    </div>

                    <p className="mt-1 text-body-sm font-medium text-text-muted">
                      {item.institution}
                    </p>

                    <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-1 text-body-sm text-text-muted">
                      <span className="flex items-center gap-1.5">
                        <Calendar size={ICON_SIZE.sm} aria-hidden="true" />
                        {item.period}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={ICON_SIZE.sm} aria-hidden="true" />
                        {item.location}
                      </span>
                      {item.score && (
                        <span className="font-medium text-accent-soft">{item.score}</span>
                      )}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.li>
          )
        })}
      </ol>
    </Section>
  )
}

export default Education
