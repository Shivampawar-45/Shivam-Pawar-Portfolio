import { motion } from 'framer-motion'
import Container from '../components/ui/Container'
import Button from '../components/ui/Button'
import Badge from '../components/ui/Badge'
import SocialIcons from '../components/ui/SocialIcons'
import ProfileImage from '../components/ui/ProfileImage'
import { SITE, RESUME_URL } from '../constants'
import { hero } from '../data/hero'
import { MOTION } from '../utils/tokens'
import profilePhoto from '../assets/images/profile.jpg'

/**
 * Full-height introduction. Two columns on desktop (copy left, portrait
 * right), stacked on mobile — image below the copy. This is the one
 * section allowed a custom layout rather than the generic <Section>
 * wrapper — everything else (spacing, type scale, color, motion) still
 * comes from the design tokens so it reads as part of the same system.
 */
function Hero() {
  return (
    <section
      id="home"
      aria-label="Introduction"
      className="relative flex min-h-screen items-center overflow-hidden bg-[radial-gradient(ellipse_80%_50%_at_50%_-10%,rgb(59_130_246_/_0.12),transparent)] pt-20"
    >
      <Container width="wide" className="relative z-10">
        <div className="grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr] lg:gap-12">
          <motion.div
            className="flex flex-col items-start gap-6"
            initial="hidden"
            animate="visible"
            variants={MOTION.stagger}
          >
            <motion.div variants={MOTION.fadeUp}>
              <Badge variant="accent" className="gap-2">
                <span className="h-1.5 w-1.5 rounded-full bg-accent-soft" aria-hidden="true" />
                {hero.availabilityLabel}
              </Badge>
            </motion.div>

            <motion.h1
              variants={MOTION.fadeUp}
              className="text-heading-lg font-display font-extrabold text-text lg:text-display"
            >
              {SITE.name}
            </motion.h1>

            <motion.p
              variants={MOTION.fadeUp}
              className="text-heading-sm font-display font-semibold text-accent-soft"
            >
              {SITE.role}
            </motion.p>

            <motion.p
              variants={MOTION.fadeUp}
              className="max-w-xl text-body-lg font-medium text-text"
            >
              {hero.headline}
            </motion.p>

            <motion.p variants={MOTION.fadeUp} className="max-w-xl text-body-lg text-text-muted">
              {hero.summary}
            </motion.p>

            <motion.div variants={MOTION.fadeUp} className="flex flex-wrap items-center gap-4 pt-2">
              <Button to="projects" variant="primary" size="lg" aria-label="View my projects">
                View My Projects
              </Button>
              <Button
                href={RESUME_URL}
                download
                variant="secondary"
                size="lg"
                aria-label="Download my resume as a PDF"
              >
                Download Resume
              </Button>
              <Button to="contact" variant="ghost" size="lg" aria-label="Go to the contact section">
                Contact Me
              </Button>
            </motion.div>

            <motion.div variants={MOTION.fadeUp} className="pt-4">
              <SocialIcons />
            </motion.div>

            <motion.div
              variants={MOTION.stagger}
              className="flex flex-wrap gap-2 pt-2"
            >
              {hero.techHighlights.map((tech) => (
                <motion.div key={tech} variants={MOTION.fadeIn}>
                  <Badge>{tech}</Badge>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          <motion.div
            className="relative justify-self-center lg:justify-self-end"
            initial="hidden"
            animate="visible"
            variants={MOTION.fadeRight}
          >
            {/* Orbit rings — sit behind the photo for depth. Only the
                rings rotate, never the photo itself. */}
            <motion.span
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[22rem] w-[22rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-transparent border-t-accent-soft/25 border-r-accent-soft/10 sm:h-[27rem] sm:w-[27rem] lg:h-[31rem] lg:w-[31rem]"
              animate={{ rotate: 360 }}
              transition={{ duration: 70, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            />
            <motion.span
              className="pointer-events-none absolute left-1/2 top-1/2 -z-10 h-[27rem] w-[27rem] -translate-x-1/2 -translate-y-1/2 rounded-full border border-accent/[0.08] sm:h-[33rem] sm:w-[33rem] lg:h-[38rem] lg:w-[38rem]"
              animate={{ rotate: -360 }}
              transition={{ duration: 95, repeat: Infinity, ease: 'linear' }}
              aria-hidden="true"
            />

            <ProfileImage
              src={profilePhoto}
              alt={`Portrait of ${SITE.name}`}
              size="lg"
              floating
            />
          </motion.div>
        </div>
      </Container>
    </section>
  )
}

export default Hero
