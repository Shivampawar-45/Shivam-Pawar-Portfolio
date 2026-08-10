import { motion } from 'framer-motion'
import Container from './Container'
import Heading from './Heading'
import { cn } from '../../utils/cn'
import { MOTION } from '../../utils/tokens'

/**
 * Standard wrapper for every page section: sets the scroll-target id,
 * consistent vertical rhythm (from the --spacing-section-y tokens), and
 * an optional Heading + Container. The heading fades/slides in on
 * scroll — this single spot is what gives every section's title a
 * consistent reveal, so individual sections only need to animate their
 * own body content.
 *
 * Sections should not hardcode their own id/padding/heading markup —
 * wrap their content in <Section> instead so spacing stays consistent
 * as sections are added, removed, or reordered.
 */
function Section({
  id,
  eyebrow,
  title,
  subtitle,
  headingAlign = 'left',
  containerWidth = 'default',
  children,
  className = '',
}) {
  return (
    <section
      id={id}
      className={cn('scroll-mt-24 py-section-y lg:py-section-y-lg', className)}
    >
      <Container width={containerWidth}>
        {title && (
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.4 }}
            variants={MOTION.fadeUp}
          >
            <Heading
              eyebrow={eyebrow}
              title={title}
              subtitle={subtitle}
              align={headingAlign}
              className="mb-12 lg:mb-16"
            />
          </motion.div>
        )}
        {children}
      </Container>
    </section>
  )
}

export default Section
