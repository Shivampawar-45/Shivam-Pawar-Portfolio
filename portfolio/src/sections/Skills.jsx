import { motion } from 'framer-motion'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { skillGroups } from '../data/skills'
import { MOTION, ICON_SIZE } from '../utils/tokens'
import { cn } from '../utils/cn'

/**
 * Categorized skill groups — no percentage bars or proficiency scores,
 * just a clear, honest inventory of what's on the resume. Fully
 * data-driven from data/skills.js; adding a skill or category means
 * editing that file only.
 */
function Skills() {
  return (
    <Section
      id="skills"
      eyebrow="Skills"
      title="What I work with"
      subtitle="A foundation in Java and object-oriented programming, extended into web development, SQL, and the tools I use day to day."
    >
      <div className="flex flex-col gap-14">
        {skillGroups.map((group) => (
          <motion.div
            key={group.id}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={MOTION.stagger}
          >
            <motion.div variants={MOTION.fadeUp} className="mb-5 flex items-baseline gap-3">
              <span className="font-display text-body-sm font-bold text-accent-soft">
                {group.number}
              </span>
              <h3 className="font-display text-heading-sm font-semibold text-text">
                {group.title}
              </h3>
            </motion.div>

            <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
              {group.skills.map((skill) => (
                <motion.li key={skill.name} variants={MOTION.fadeUp}>
                  <Card
                    variant="interactive"
                    className={cn('group h-full', skill.primary && 'border-accent/50')}
                  >
                    <div className="flex flex-col items-center gap-3 py-2 text-center">
                      <span
                        className={cn(
                          'flex h-12 w-12 items-center justify-center rounded-md transition-all duration-[250ms] ease-standard group-hover:-translate-y-0.5 group-hover:scale-110',
                          skill.primary
                            ? 'bg-accent/15 text-accent-soft'
                            : 'bg-surface-hover text-text-muted'
                        )}
                      >
                        <skill.icon size={ICON_SIZE.lg} aria-hidden="true" />
                      </span>
                      <span className="text-body-sm font-medium text-text">{skill.name}</span>
                      <span className="text-caption text-text-muted">{group.title}</span>
                      {skill.primary && (
                        <Badge variant="accent" className="mt-1">
                          Primary Focus
                        </Badge>
                      )}
                    </div>
                  </Card>
                </motion.li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </Section>
  )
}

export default Skills
