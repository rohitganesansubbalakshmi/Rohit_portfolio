import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Menu, X } from 'lucide-react'
import { navLinks } from '../data/content.js'

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const handleLinkClick = () => setOpen(false)

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        scrolled ? 'bg-ink/90 backdrop-blur-md border-b border-line' : 'bg-transparent'
      }`}
    >
      <nav className="container-content flex items-center justify-between h-16 md:h-20">
        <a
          href="#top"
          className="group flex items-center gap-3.5 transition-colors hover:text-brass"
          aria-label="G. S. Rohit — home"
        >
          <span
            className="grid h-12 w-12 place-items-center rounded-xl border border-brass/60 bg-[radial-gradient(circle_at_top,_rgba(211,163,84,0.18),_rgba(20,18,25,0.62)_52%,_rgba(20,18,25,0.9))] shadow-[0_0_0_1px_rgba(211,163,84,0.12)]"
            aria-hidden="true"
          >
            <span className="font-display text-[0.76rem] tracking-[0.24em] text-bone">GS</span>
          </span>

          <span className="flex flex-col leading-none">
            <span className="font-display text-[1.12rem] tracking-[0.2em] text-bone uppercase">
              G.S.
            </span>
            <span className="mt-1.5 flex items-center gap-2">
              <span className="h-px w-4 bg-brass/80" />
              <span className="text-[0.54rem] uppercase tracking-[0.34em] text-mist/75">
                Rohit
              </span>
            </span>
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-9">
          {navLinks.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className="text-sm text-mist hover:text-bone transition-colors"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center rounded-full border border-line px-5 py-2 text-sm text-bone hover:border-brass hover:text-brass transition-colors"
        >
          Start a project
        </a>

        <button
          type="button"
          className="md:hidden text-bone p-2 -mr-2"
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-ink border-b border-line"
          >
            <ul className="container-content flex flex-col gap-1 py-4">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block py-3 text-base text-bone/90 hover:text-brass transition-colors"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href="#contact"
                  onClick={handleLinkClick}
                  className="inline-flex items-center rounded-full border border-line px-5 py-2 text-sm text-bone hover:border-brass hover:text-brass transition-colors"
                >
                  Start a project
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
