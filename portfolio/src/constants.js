/**
 * App-wide constants.
 *
 * NAV_LINKS drives both the Navbar and the Footer's quick links, and each
 * `id` must match the `id` prop passed to the corresponding <Section />.
 * Add or reorder a nav item here only — nothing else needs to change.
 */
export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
]

export const RESUME_URL = '/resume.pdf'

export const SITE = {
  name: 'Shivam Ramesh Pawar',
  role: 'Java Full Stack Developer',
  location: 'Pune, Maharashtra, India',
  email: 'shivpawar1902@gmail.com',
  phone: '+91 7385506449',
}
