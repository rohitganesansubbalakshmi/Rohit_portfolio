import { motion } from 'framer-motion'
import { Code2, BrainCircuit, Workflow, PenTool } from 'lucide-react'
import NodeMark from './NodeMark.jsx'

const capabilities = [
  { icon: Code2, title: 'Full-Stack Development', description: 'Complete web applications, from database to interface.' },
  { icon: BrainCircuit, title: 'AI & ML', description: 'Intelligent features built on real models, not gimmicks.' },
  { icon: Workflow, title: 'Automation', description: 'Workflows that remove repetitive manual work.' },
  { icon: PenTool, title: 'UI/UX Design', description: 'Interfaces designed before a single line is written.' },
]

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' } },
}

export default function About() {
  return (
    <section id="about" className="border-t border-line py-24 sm:py-32">
      <div className="container-content">
        <div className="grid gap-16 lg:grid-cols-[1.1fr_0.9fr] lg:gap-24">
          <div>
            <NodeMark className="mb-6" />
            <motion.h2
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              className="text-balance font-display text-4xl font-medium leading-tight text-bone sm:text-5xl"
            >
              More than just code.
            </motion.h2>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: '-80px' }}
              variants={fadeUp}
              transition={{ delay: 0.1 }}
              className="mt-8 space-y-5 text-lg leading-relaxed text-mist"
            >
              <p>
                Every product G. S. Rohit builds starts as a design decision, not
                a technical one. Design thinking shapes the structure; development
                turns it into something real; AI and automation make it work
                harder than a static interface ever could.
              </p>
              <p>
                That combination — design, code, AI and automation — is treated
                as one discipline rather than four separate jobs, which is what
                keeps the end result feeling considered rather than assembled.
              </p>
              <p>
                An early background in hardware and embedded systems still shows
                up occasionally, mostly as a habit of thinking in terms of how
                things are actually wired together, on a screen or on a circuit
                board.
              </p>
            </motion.div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
            {capabilities.map((cap, i) => (
              <motion.div
                key={cap.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-60px' }}
                transition={{ duration: 0.6, delay: i * 0.08, ease: 'easeOut' }}
                className="group rounded-2xl border border-line bg-surface p-6 transition-colors duration-300 hover:border-brass/50"
              >
                <cap.icon
                  size={22}
                  className="mb-4 text-brass transition-transform duration-300 group-hover:-translate-y-0.5"
                  strokeWidth={1.6}
                />
                <h3 className="font-display text-base font-medium text-bone">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-mist">
                  {cap.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
