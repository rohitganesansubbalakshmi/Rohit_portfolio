import { useState } from 'react'
import { motion } from 'framer-motion'
import NodeMark from './NodeMark.jsx'
import ProjectMockup from './ProjectMockup.jsx'
import ProjectModal from './ProjectModal.jsx'
import { projects, experiments } from '../data/content.js'

// Asymmetric spans so the grid doesn't read as a uniform card kit.
const spans = ['lg:col-span-7', 'lg:col-span-5', 'lg:col-span-5', 'lg:col-span-7']

export default function Projects() {
  const [active, setActive] = useState(null)

  return (
    <section id="work" className="border-t border-line py-24 sm:py-32">
      <div className="container-content">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <NodeMark className="mb-6" />
            <h2 className="max-w-xl text-balance font-display text-4xl font-medium leading-tight text-bone sm:text-5xl">
              Selected work.
            </h2>
          </div>
          <p className="max-w-xs text-mist">
            Software, AI and automation projects — each one solving a specific,
            real problem.
          </p>
        </div>

        <div className="mt-16 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {projects.map((project, i) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ duration: 0.6, delay: (i % 2) * 0.08, ease: 'easeOut' }}
              className={`group col-span-1 ${spans[i] ?? 'lg:col-span-6'}`}
            >
              <button
                type="button"
                onClick={() => setActive(project)}
                className="block w-full rounded-2xl border border-line bg-surface p-5 text-left transition-colors duration-300 hover:border-brass/40 sm:p-6"
              >
                <div className="aspect-[16/10] w-full overflow-hidden rounded-xl">
                  <div className="h-full w-full transition-transform duration-500 ease-out group-hover:scale-[1.04]">
                    <ProjectMockup
                      title={project.title}
                      category={project.category}
                      image={project.image}
                    />
                  </div>
                </div>

                <div className="mt-5 flex items-start justify-between gap-4">
                  <div>
                    <span className="text-sm text-brass/80">
                      {project.category}
                    </span>
                    <h3 className="mt-1.5 font-display text-xl font-medium text-bone">
                      {project.title}
                    </h3>
                  </div>
                </div>

                <p className="mt-3 max-w-md text-sm leading-relaxed text-mist">
                  {project.problem}
                </p>

                <span className="mt-5 inline-flex items-center text-sm font-medium text-bone underline decoration-line underline-offset-4 transition-colors group-hover:text-brass group-hover:decoration-brass">
                  View case study
                </span>
              </button>
            </motion.article>
          ))}

          {/* Lightweight experiments teaser — not a full case study */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className="col-span-1 rounded-2xl border border-dashed border-line p-6 sm:p-8 lg:col-span-12"
          >
            <h3 className="font-display text-xl font-medium text-bone">
              {experiments.title}
            </h3>
            <p className="mt-2 max-w-2xl text-sm leading-relaxed text-mist">
              {experiments.description}
            </p>
            <div className="mt-5 flex flex-wrap gap-2">
              {experiments.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-line px-3 py-1 text-xs text-mist"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.div>
        </div>
      </div>

      <ProjectModal project={active} onClose={() => setActive(null)} />
    </section>
  )
}
