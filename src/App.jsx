import { motion, useScroll, useSpring } from 'framer-motion'
import Navbar from './components/Navbar.jsx'
import Hero from './components/Hero.jsx'
import About from './components/About.jsx'
import TechStack from './components/TechStack.jsx'
import Experience from './components/Experience.jsx'
import Projects from './components/Projects.jsx'
import Services from './components/Services.jsx'
import Process from './components/Process.jsx'
import HardwareProjects from './components/HardwareProjects.jsx'
import Contact from './components/Contact.jsx'
import Footer from './components/Footer.jsx'

export default function App() {
  const { scrollYProgress } = useScroll()
  const progress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 30,
    restDelta: 0.001,
  })

  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-bone focus:px-5 focus:py-2.5 focus:text-sm focus:text-ink"
      >
        Skip to content
      </a>

      <motion.div
        className="fixed inset-x-0 top-0 z-[55] h-0.5 origin-left bg-brass"
        style={{ scaleX: progress }}
        aria-hidden="true"
      />

      <Navbar />

      <main id="main">
        <Hero />
        <About />
        <Projects />
        <TechStack />
        <Experience />
        <Services />
        <Process />
        <HardwareProjects />
        <Contact />
      </main>

      <Footer />
    </>
  )
}
