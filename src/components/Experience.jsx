import { motion } from 'framer-motion'
import NodeMark from './NodeMark.jsx'
import { experience } from '../data/content.js'

export default function Experience() {
  return (
    <section id="experience" className="border-t border-line py-24 sm:py-32">
      <div className="container-content">
        <NodeMark className="mb-6" />
        <h2 className="max-w-xl text-balance font-display text-4xl font-medium leading-tight text-bone sm:text-5xl">
          How the work evolved.
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist">
          From visual design to design-to-code to AI-driven products —
          each stage still shows up in the work today.
        </p>

        <div className="relative mt-16">
          <div
            className="absolute left-[7px] top-2 bottom-2 w-px bg-line sm:left-[7px]"
            aria-hidden="true"
          />
          <ol className="space-y-12">
            {experience.map((item, i) => (
              <motion.li
                key={item.id}
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-100px' }}
                transition={{ duration: 0.5, delay: i * 0.06, ease: 'easeOut' }}
                className="relative pl-8"
              >
                <span
                  className="absolute left-0 top-1.5 h-[15px] w-[15px] rounded-full border-2 border-brass bg-ink"
                  aria-hidden="true"
                />
                <div className="flex flex-col gap-1.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6">
                  <h3 className="font-display text-xl font-medium text-bone">
                    {item.title}
                  </h3>
                  <span className="text-sm text-brass/90">{item.tools}</span>
                </div>
                <p className="mt-2 max-w-2xl text-base leading-relaxed text-mist">
                  {item.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
