import { FaLinkedin, FaGithub, FaEnvelope } from 'react-icons/fa'

/**
 * Social / contact links shown in the Hero, Contact section, and Footer.
 * Limited to what's on the resume — LinkedIn, GitHub, and email.
 * `icon` holds the component reference itself (not JSX) so consumers
 * decide how to render and size it, e.g. <link.icon size={20} />.
 */
export const socialLinks = [
  {
    id: 'linkedin',
    label: 'LinkedIn',
    url: 'https://www.linkedin.com/in/shivam-pawar-9b27b1258/',
    icon: FaLinkedin,
  },
  {
    id: 'github',
    label: 'GitHub',
    url: 'https://github.com/Shivampawar-45',
    icon: FaGithub,
  },
  {
    id: 'email',
    label: 'Email',
    url: 'mailto:shivpawar1902@gmail.com',
    icon: FaEnvelope,
  },
]
