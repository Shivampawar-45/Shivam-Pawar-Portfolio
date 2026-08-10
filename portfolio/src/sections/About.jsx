import { motion } from 'framer-motion'
import { GraduationCap, Code2 } from 'lucide-react'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import { aboutContent } from '../data/about'
import { hero } from '../data/hero'
import { MOTION, ICON_SIZE } from '../utils/tokens'

function About() {
  return (
    <Section
      id="about"
      eyebrow="About"
      title="Beyond the headline"
      subtitle="A bit more on my background and how I approach building software."
    >
      <div className="grid items-start gap-12 lg:grid-cols-[1.3fr_1fr]">
        <motion.div
          className="flex flex-col gap-5"
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          variants={MOTION.stagger}
        >
          {aboutContent.paragraphs.map((paragraph) => (
            <motion.p key={paragraph} variants={MOTION.fadeUp} className="text-body-lg text-text-muted">
              {paragraph}
            </motion.p>
          ))}

          <motion.div
            variants={MOTION.fadeUp}
            className="mt-2 flex items-center gap-3 border-t border-border pt-5"
          >
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent-soft">
              <GraduationCap size={ICON_SIZE.md} aria-hidden="true" />
            </span>
            <p className="text-body-sm text-text-muted">
              <span className="font-medium text-text">{aboutContent.education.degree}</span>
              {' — '}
              {aboutContent.education.institution}
            </p>
          </motion.div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <Card variant="interactive" className="shadow-elevated">
            <div className="mb-5 flex items-center gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-accent/10 text-accent-soft">
                <Code2 size={ICON_SIZE.md} aria-hidden="true" />
              </span>
              <h3 className="font-display text-heading-sm font-semibold text-text">
                Developer Profile
              </h3>
            </div>
            <p className="mb-5 text-body-sm text-text-muted">
              The core technologies I build with day to day.
            </p>
            <div className="flex flex-wrap gap-2">
              {hero.techHighlights.map((tech) => (
                <Badge key={tech} variant="accent">
                  {tech}
                </Badge>
              ))}
            </div>
          </Card>
        </motion.div>
      </div>
    </Section>
  )
}

export default About
