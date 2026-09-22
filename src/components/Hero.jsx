import { motion } from 'framer-motion'
import { ArrowDown } from 'lucide-react'
import { heroContent, profile } from '../data/content.js'

const headlineWords = heroContent.headline.split(' ')

const container = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.045, delayChildren: 0.15 },
  },
}

const word = {
  hidden: { y: '110%' },
  visible: {
    y: '0%',
    transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] },
  },
}

export default function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-[100svh] items-center overflow-hidden pt-24 pb-16"
    >
      {/* Background connector-line motif — the one non-user-triggered flourish */}
      <svg
        className="pointer-events-none absolute -right-24 top-1/2 hidden -translate-y-1/2 opacity-[0.35] md:block"
        width="560"
        height="560"
        viewBox="0 0 560 560"
        fill="none"
        aria-hidden="true"
      >
        <motion.path
          d="M80 460 L280 120 L480 460 L280 300 Z M280 120 L280 300"
          stroke="#2C2833"
          strokeWidth="1.5"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 1.8, ease: 'easeInOut', delay: 0.3 }}
        />
        <motion.circle
          cx="280" cy="120" r="5" fill="#D3A354"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 1.6, duration: 0.4, ease: 'backOut' }}
        />
        <motion.circle
          cx="80" cy="460" r="5" fill="#F3F0EA"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 1.7, duration: 0.4, ease: 'backOut' }}
        />
        <motion.circle
          cx="480" cy="460" r="5" fill="#F3F0EA"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 1.8, duration: 0.4, ease: 'backOut' }}
        />
        <motion.circle
          cx="280" cy="300" r="4" fill="#9A94A6"
          initial={{ scale: 0 }} animate={{ scale: 1 }}
          transition={{ delay: 1.9, duration: 0.4, ease: 'backOut' }}
        />
      </svg>

      <div className="container-content relative">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5 }}
          className="mb-8 inline-flex items-center gap-2.5 rounded-full border border-line px-4 py-1.5 text-sm text-mist"
        >
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brass/60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-brass" />
          </span>
          {profile.availability}
        </motion.div>

        <h1 className="max-w-4xl text-balance font-display text-[2.6rem] font-medium leading-[1.08] text-bone sm:text-6xl lg:text-[4.6rem]">
          <motion.span
            variants={container}
            initial="hidden"
            animate="visible"
            className="block"
          >
            {headlineWords.map((w, i) => (
              <span key={i} className="inline-block overflow-hidden pb-1 pr-[0.28em] align-bottom">
                <motion.span variants={word} className="inline-block">
                  {w}
                </motion.span>
              </span>
            ))}
          </motion.span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9, ease: 'easeOut' }}
          className="mt-7 max-w-xl text-balance text-lg leading-relaxed text-mist"
        >
          {heroContent.subcopy}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 1.05, ease: 'easeOut' }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#work"
            className="inline-flex items-center rounded-full bg-bone px-7 py-3.5 text-sm font-medium text-ink transition-transform duration-300 hover:scale-[1.03] hover:bg-brass"
          >
            {heroContent.primaryCta}
          </a>
          <a
            href="#contact"
            className="inline-flex items-center rounded-full border border-line px-7 py-3.5 text-sm font-medium text-bone transition-colors duration-300 hover:border-brass hover:text-brass"
          >
            {heroContent.secondaryCta}
          </a>
        </motion.div>
      </div>

      <motion.a
        href="#about"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.6, duration: 0.8 }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 text-mist hover:text-brass transition-colors md:flex"
        aria-label="Scroll to about section"
      >
        <ArrowDown size={18} className="animate-bounce" />
      </motion.a>
    </section>
  )
}
