import { FaJava } from 'react-icons/fa'
import { SiJavascript } from 'react-icons/si'
import { Globe, Trophy } from 'lucide-react'

/**
 * Certifications and training, sourced directly from the resume. The
 * resume does not include dates, certificate IDs, or credential URLs —
 * `credentialUrl` stays `null` until a real one is provided, and the
 * component renders a clearly-marked disabled state rather than a
 * fabricated link. Add another entry by adding one object here.
 */
export const certifications = [
  {
    id: 'web-development-udemy',
    title: 'Web Development Course',
    issuer: 'Udemy',
    category: 'Web Development',
    icon: Globe,
    credentialUrl: null, // TODO: add real credential URL when available
  },
  {
    id: 'java-training-iit-bombay',
    title: 'Java Training',
    issuer: 'IIT Bombay',
    category: 'Java',
    icon: FaJava,
    credentialUrl: null,
  },
  {
    id: 'iot-project-competition',
    title: 'IoT Based Project Competition',
    issuer: null,
    category: 'Competition',
    icon: Trophy,
    credentialUrl: null,
  },
  {
    id: 'javascript-training-iit-bombay',
    title: 'JavaScript Training',
    issuer: 'IIT Bombay',
    category: 'JavaScript',
    icon: SiJavascript,
    credentialUrl: null,
  },
]
