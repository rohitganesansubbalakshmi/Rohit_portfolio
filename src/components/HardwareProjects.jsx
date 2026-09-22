import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus } from 'lucide-react'
import { hardwareProjects } from '../data/content.js'

// Deliberately quieter than the software sections: smaller type, no imagery,
// collapsed by default. A supporting technical dimension, not the headline.
export default function HardwareProjects() {
  const [openId, setOpenId] = useState(null)

  return (
    <section id="hardware" className="border-t border-line py-20 sm:py-24">
      <div className="container-content">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl font-medium text-bone">
            Selected hardware &amp; embedded work
          </h2>
          <p className="mt-3 text-base leading-relaxed text-mist">
            A secondary technical thread — embedded builds where the same
            systems thinking applies to physical components instead of screens.
          </p>
        </div>

        <div className="mt-10 divide-y divide-line border-y border-line">
          {hardwareProjects.map((item) => {
            const isOpen = openId === item.id
            return (
              <div key={item.id}>
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : item.id)}
                    aria-expanded={isOpen}
                    aria-controls={`panel-${item.id}`}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-brass"
                  >
                    <span className="text-base font-medium text-bone">
                      {item.title}
                    </span>
                    <span className="flex items-center gap-4 shrink-0">
                      <span className="hidden text-xs text-mist sm:inline">
                        {item.components[0]}
                      </span>
                      <motion.span
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={{ duration: 0.25 }}
                        className="text-mist"
                      >
                        <Plus size={16} />
                      </motion.span>
                    </span>
                  </button>
                </h3>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      id={`panel-${item.id}`}
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <div className="grid gap-6 pb-8 pt-1 sm:grid-cols-2">
                        <Field label="Concept" value={item.concept} />
                        <Field label="Technical approach" value={item.approach} />
                        <Field label="Components used" value={item.components.join(', ')} />
                        <Field label="My contribution" value={item.contribution} />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Field({ label, value }) {
  return (
    <div>
      <h4 className="text-xs font-medium text-brass/90">{label}</h4>
      <p className="mt-1.5 text-sm leading-relaxed text-mist">{value}</p>
    </div>
  )
}
