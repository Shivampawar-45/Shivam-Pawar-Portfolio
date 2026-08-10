import { MotionConfig } from 'framer-motion'
import Navbar from './Navbar'
import Footer from './Footer'
import AmbientBackground from './AmbientBackground'

/**
 * Page-level shell: skip-to-content link, semantic landmarks, the fixed
 * Navbar, and the Footer. Every page composition should go through
 * <Layout> rather than rendering <main> directly, so the skip link and
 * landmark structure stay consistent if the page shell changes later.
 *
 * MotionConfig with reducedMotion="user" makes every Framer Motion
 * animation in the app respect the OS-level prefers-reduced-motion
 * setting automatically, without each section handling it separately.
 *
 * AmbientBackground is mounted once here (not per-section) so the same
 * gradient/grid/particle visual language continues unbroken as the
 * person scrolls from Hero through Footer, rather than resetting at
 * each section boundary.
 */
function Layout({ children }) {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-background text-text">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>

        <AmbientBackground />

        <Navbar />

        <main id="main-content">{children}</main>

        <Footer />
      </div>
    </MotionConfig>
  )
}

export default Layout
