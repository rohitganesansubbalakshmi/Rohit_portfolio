import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import NodeMark from './NodeMark.jsx'
import { process } from '../data/content.js'

export default function Process() {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 75%', 'end 60%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="process" className="border-t border-line py-24 sm:py-32">
      <div className="container-content">
        <NodeMark className="mb-6" />
        <h2 className="max-w-xl text-balance font-display text-4xl font-medium leading-tight text-bone sm:text-5xl">
          How a project runs.
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist">
          Four stages, in order, every time — so you always know where things stand.
        </p>

        <div ref={ref} className="relative mt-16">
          {/* Progress rail: horizontal on desktop, vertical on mobile */}
          <div
            className="absolute left-[9px] top-2 h-[calc(100%-1rem)] w-px bg-line lg:left-0 lg:top-[9px] lg:h-px lg:w-full"
            aria-hidden="true"
          >
            <motion.div
              className="h-full w-full origin-top bg-brass lg:origin-left"
              style={{ scaleY: lineScale, scaleX: lineScale }}
            />
          </div>

          <ol className="grid gap-10 lg:grid-cols-4 lg:gap-8">
            {process.map((step, i) => (
              <motion.li
                key={step.number}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ duration: 0.5, delay: i * 0.1, ease: 'easeOut' }}
                className="relative pl-9 lg:pl-0 lg:pt-10"
              >
                <span
                  className="absolute left-0 top-1.5 h-[19px] w-[19px] rounded-full border-2 border-brass bg-ink lg:top-0"
                  aria-hidden="true"
                />
                <span className="font-display text-sm text-brass">{step.number}</span>
                <h3 className="mt-1 font-display text-xl font-medium text-bone">
                  {step.title}
                </h3>
                <p className="mt-2 text-base leading-relaxed text-mist">
                  {step.description}
                </p>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  )
}
