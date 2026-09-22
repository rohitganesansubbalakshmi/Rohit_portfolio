import { motion } from 'framer-motion'
import { Code2, BrainCircuit, Workflow, PenTool } from 'lucide-react'
import NodeMark from './NodeMark.jsx'
import { services } from '../data/content.js'

const icons = {
  'service-fullstack': Code2,
  'service-ai': BrainCircuit,
  'service-automation': Workflow,
  'service-design': PenTool,
}

export default function Services() {
  return (
    <section id="services" className="border-t border-line py-24 sm:py-32">
      <div className="container-content">
        <NodeMark className="mb-6" />
        <h2 className="max-w-xl text-balance font-display text-4xl font-medium leading-tight text-bone sm:text-5xl">
          What I can build for you.
        </h2>

        <div className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {services.map((service, i) => {
            const Icon = icons[service.id] ?? Code2
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.5, delay: i * 0.07, ease: 'easeOut' }}
                className="group relative bg-ink p-8 transition-colors duration-300 hover:bg-surface sm:p-10"
              >
                <Icon
                  size={26}
                  strokeWidth={1.5}
                  className="text-brass transition-transform duration-300 group-hover:-translate-y-1"
                />
                <h3 className="mt-6 font-display text-xl font-medium text-bone">
                  {service.title}
                </h3>
                <p className="mt-2.5 max-w-sm text-base leading-relaxed text-mist">
                  {service.description}
                </p>
                <span
                  className="absolute bottom-0 left-0 h-px w-0 bg-brass transition-all duration-500 group-hover:w-full"
                  aria-hidden="true"
                />
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
