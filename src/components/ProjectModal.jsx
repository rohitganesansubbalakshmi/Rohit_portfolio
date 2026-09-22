import { useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X } from 'lucide-react'
import ProjectMockup from './ProjectMockup.jsx'

export default function ProjectModal({ project, onClose }) {
  const closeRef = useRef(null)

  useEffect(() => {
    if (!project) return
    closeRef.current?.focus()
    const onKey = (e) => e.key === 'Escape' && onClose()
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [project, onClose])

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="fixed inset-0 z-[60] flex items-start justify-center overflow-y-auto bg-ink/80 p-4 backdrop-blur-sm sm:items-center sm:p-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          onMouseDown={(e) => e.target === e.currentTarget && onClose()}
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-title"
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="my-8 w-full max-w-3xl rounded-2xl border border-line bg-surface p-6 sm:p-10"
          >
            <div className="flex items-start justify-between gap-6">
              <div>
                <span className="text-sm text-brass">{project.category}</span>
                <h3
                  id="case-study-title"
                  className="mt-1.5 font-display text-2xl font-medium text-bone sm:text-3xl"
                >
                  {project.title}
                </h3>
              </div>
              <button
                ref={closeRef}
                type="button"
                onClick={onClose}
                className="shrink-0 rounded-full border border-line p-2 text-mist hover:border-brass hover:text-brass transition-colors"
                aria-label="Close case study"
              >
                <X size={18} />
              </button>
            </div>

            <div className="mt-6 aspect-[16/9] w-full">
              <ProjectMockup
                title={project.title}
                category={project.category}
                image={project.image}
              />
            </div>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <CaseSection label="Problem" text={project.problem} />
              <CaseSection label="Solution" text={project.solution} />
              <CaseSection label="My Role" text={project.role} />
              <div>
                <h4 className="text-sm font-medium text-bone">Technologies</h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.technologies.map((t) => (
                    <span
                      key={t}
                      className="rounded-full border border-line px-3 py-1 text-xs text-mist"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-8 rounded-xl border border-line bg-ink p-5">
              <h4 className="text-sm font-medium text-bone">Outcome</h4>
              <p className="mt-2 text-sm leading-relaxed text-mist">{project.outcome}</p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function CaseSection({ label, text }) {
  return (
    <div>
      <h4 className="text-sm font-medium text-bone">{label}</h4>
      <p className="mt-2 text-sm leading-relaxed text-mist">{text}</p>
    </div>
  )
}
