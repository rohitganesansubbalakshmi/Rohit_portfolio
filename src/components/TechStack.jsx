import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import NodeMark from './NodeMark.jsx'
import { skillGroups } from '../data/content.js'

export default function TechStack() {
  const [activeId, setActiveId] = useState(skillGroups[0].id)
  const active = skillGroups.find((g) => g.id === activeId)

  return (
    <section id="stack" className="border-t border-line py-24 sm:py-32">
      <div className="container-content">
        <NodeMark className="mb-6" />
        <h2 className="max-w-xl text-balance font-display text-4xl font-medium leading-tight text-bone sm:text-5xl">
          One toolkit, six disciplines.
        </h2>
        <p className="mt-5 max-w-lg text-lg leading-relaxed text-mist">
          Filter by discipline to see what’s actually behind each project.
        </p>

        <div className="mt-14 grid gap-10 lg:grid-cols-[280px_1fr] lg:gap-16">
          {/* Category tabs */}
          <div className="flex gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible lg:pb-0">
            {skillGroups.map((group) => {
              const isActive = group.id === activeId
              return (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setActiveId(group.id)}
                  aria-pressed={isActive}
                  className={`relative shrink-0 rounded-xl border px-4 py-3.5 text-left transition-colors duration-300 lg:shrink lg:w-full ${
                    isActive
                      ? 'border-brass/60 bg-surface'
                      : 'border-line bg-transparent hover:border-mist/40'
                  }`}
                >
                  <span
                    className={`block text-sm font-medium transition-colors ${
                      isActive ? 'text-brass' : 'text-bone'
                    }`}
                  >
                    {group.label}
                  </span>
                  <span className="mt-0.5 hidden text-xs text-mist lg:block">
                    {group.blurb}
                  </span>
                </button>
              )
            })}
          </div>

          {/* Skill chips for the active category */}
          <div className="min-h-[220px] rounded-2xl border border-line bg-surface/60 p-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={active.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.3, ease: 'easeOut' }}
              >
                <p className="mb-6 text-sm text-mist lg:hidden">{active.blurb}</p>
                <div className="flex flex-wrap gap-3">
                  {active.skills.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.25, delay: i * 0.03 }}
                      className="rounded-full border border-line bg-ink px-4 py-2 text-sm text-bone/90 transition-colors duration-200 hover:border-brass/50 hover:text-brass"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
    </section>
  )
}
