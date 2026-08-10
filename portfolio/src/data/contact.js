import { Mail, Phone } from 'lucide-react'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { SITE } from '../constants'
import { socialLinks } from './social'

const linkedinUrl = socialLinks.find((link) => link.id === 'linkedin')?.url ?? null
const githubUrl = socialLinks.find((link) => link.id === 'github')?.url ?? null

/**
 * Centralized contact info for the Contact section's info cards.
 * Email and phone come straight from the resume; LinkedIn/GitHub reuse
 * the same URLs as data/social.js so there's one source of truth
 * instead of the link being duplicated in two files.
 */
export const contactInfo = [
  {
    id: 'email',
    label: 'Email',
    value: SITE.email,
    href: `mailto:${SITE.email}`,
    icon: Mail,
  },
  {
    id: 'phone',
    label: 'Phone',
    value: SITE.phone,
    href: `tel:${SITE.phone.replace(/\s+/g, '')}`,
    icon: Phone,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    value: linkedinUrl ? linkedinUrl.replace(/^https?:\/\//, '').replace(/\/$/, '') : null,
    href: linkedinUrl,
    icon: FaLinkedin,
  },
  {
    id: 'github',
    label: 'GitHub',
    value: githubUrl ? githubUrl.replace(/^https?:\/\//, '') : null,
    href: githubUrl,
    icon: FaGithub,
  },
]
