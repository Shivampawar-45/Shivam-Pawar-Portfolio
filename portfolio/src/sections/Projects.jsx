import { motion } from 'framer-motion'
import { ExternalLink, CheckCircle2 } from 'lucide-react'
import { FaGithub } from 'react-icons/fa'
import Section from '../components/ui/Section'
import Card from '../components/ui/Card'
import Badge from '../components/ui/Badge'
import Button from '../components/ui/Button'
import { projects } from '../data/projects'
import { MOTION, ICON_SIZE } from '../utils/tokens'

/**
 * Project grid. Fully data-driven from data/projects.js — adding a
 * third project means adding one object there, nothing here changes.
 * The `featured` flag gives a project a subtle visual emphasis (accent
 * border + "Featured Project" badge) without resizing the grid.
 */
function Projects() {
  return (
    <Section
      id="projects"
      eyebrow="Projects"
      title="Things I've built"
      subtitle="Two projects that reflect where my hands-on experience is: full-stack Java development and applying machine learning to a real-world problem."
      containerWidth="wide"
    >
      <motion.div
        className="grid gap-8 lg:grid-cols-2"
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2 }}
        variants={MOTION.stagger}
      >
        {projects.map((project) => (
          <motion.div key={project.id} variants={MOTION.fadeUp}>
            <Card
              variant="interactive"
              className={project.featured ? 'flex h-full flex-col gap-5 border-accent/40' : 'flex h-full flex-col gap-5'}
            >
              {/* Image / visual placeholder — subtle scale on hover */}
              <div className="overflow-hidden rounded-md border border-border">
                <motion.div
                  className="flex h-44 items-center justify-center bg-gradient-to-br from-surface-hover to-background"
                  whileHover={{ scale: 1.03 }}
                  transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                >
                  <span className="px-4 text-center font-display text-heading-sm font-bold text-text-muted/40">
                    {project.title}
                  </span>
                </motion.div>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="default">{project.category}</Badge>
                {project.featured && <Badge variant="accent">Featured Project</Badge>}
              </div>

              <h3 className="font-display text-heading-sm font-semibold text-text">
                {project.title}
              </h3>

              <p className="text-body-sm text-text-muted">{project.description}</p>

              <ul className="flex flex-col gap-2">
                {project.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-2 text-body-sm text-text-muted">
                    <CheckCircle2
                      size={ICON_SIZE.sm}
                      className="mt-0.5 shrink-0 text-accent-soft"
                      aria-hidden="true"
                    />
                    {feature}
                  </li>
                ))}
              </ul>

              <motion.div
                className="flex flex-wrap gap-2"
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.5 }}
                variants={MOTION.stagger}
              >
                {project.technologies.map((tech) => (
                  <motion.div key={tech} variants={MOTION.fadeIn}>
                    <Badge variant="accent">{tech}</Badge>
                  </motion.div>
                ))}
              </motion.div>

              <div className="mt-auto flex flex-wrap gap-3 pt-2">
                {project.githubUrl ? (
                  <Button
                    href={project.githubUrl}
                    variant="secondary"
                    size="sm"
                    icon={FaGithub}
                    aria-label={`View the ${project.title} source code on GitHub`}
                  >
                    GitHub
                  </Button>
                ) : (
                  <Button
                    variant="secondary"
                    size="sm"
                    icon={FaGithub}
                    disabled
                    aria-label={`GitHub link for ${project.title} is not yet available`}
                  >
                    GitHub — Coming Soon
                  </Button>
                )}

                {project.liveUrl ? (
                  <Button
                    href={project.liveUrl}
                    variant="outline"
                    size="sm"
                    icon={ExternalLink}
                    aria-label={`View a live demo of ${project.title}`}
                  >
                    Live Demo
                  </Button>
                ) : (
                  <Button
                    variant="outline"
                    size="sm"
                    icon={ExternalLink}
                    disabled
                    aria-label={`Live demo for ${project.title} is not yet available`}
                  >
                    Live Demo — Coming Soon
                  </Button>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </motion.div>
    </Section>
  )
}

export default Projects
