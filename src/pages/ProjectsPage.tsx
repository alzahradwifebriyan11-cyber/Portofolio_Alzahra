import { motion } from 'framer-motion'
import {
  ArrowUpRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Layers,
} from 'lucide-react'
import { Link } from 'react-router-dom'
import { projectsData } from '../data/projects'
import { fadeUpItem, pageTransition, staggerGrid } from '../motion/variants'

export function ProjectsPage() {
  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-7"
    >
      <div>
        <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
          <Layers className="h-3.5 w-3.5" />
          <span>Project Showcase</span>
        </span>
        <h1 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Proyek Terpilih
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
          Dua proyek utama yang menampilkan pengalaman saya sebagai Frontend
          Developer dalam membangun aplikasi web produksi dan aplikasi
          pendidikan berbasis AI.
        </p>
      </div>

      <motion.div
        variants={staggerGrid}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-6 lg:grid-cols-2"
      >
        {projectsData.map((project, index) => {
          const isCompleted = project.status === 'Completed'
          return (
            <motion.article
              key={project.id}
              variants={fadeUpItem}
              whileHover={{ y: -6, scale: 1.01 }}
              transition={{ type: 'spring', stiffness: 260, damping: 20 }}
              className="glass-card group relative flex flex-col justify-between overflow-hidden rounded-3xl p-6 transition-all duration-300 hover:border-[#76BFFF]/70 hover:shadow-[0_22px_50px_-14px_rgba(49,140,231,0.45)]"
            >
              {/* Top Gradient Geometric Banner */}
              <div
                className={`relative mb-5 h-36 overflow-hidden rounded-2xl border border-white/30 bg-gradient-to-br ${project.visualAccent} p-5 text-white`}
              >
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -top-10 -right-10 h-36 w-36 rotate-12 rounded-2xl border border-white/25 bg-white/10 transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute -bottom-10 left-8 h-28 w-28 -rotate-12 rounded-full border border-white/20 bg-white/10 transition-transform duration-500 group-hover:translate-x-3"
                />

                <div className="relative z-10 flex items-center justify-between">
                  <span className="rounded-full border border-white/35 bg-white/15 px-3 py-1 font-mono text-[11px] font-semibold backdrop-blur-md">
                    0{index + 1} • {project.year}
                  </span>
                  <span
                    className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold backdrop-blur-md ${
                      isCompleted
                        ? 'border-emerald-200/60 bg-emerald-400/20 text-white'
                        : 'border-[#B9E4FF]/60 bg-white/15 text-[#B9E4FF]'
                    }`}
                  >
                    {isCompleted ? (
                      <CheckCircle2 className="h-3.5 w-3.5" />
                    ) : (
                      <Clock className="h-3.5 w-3.5" />
                    )}
                    {project.status}
                  </span>
                </div>

                <div className="relative z-10 mt-6">
                  <p className="text-[11px] font-semibold tracking-wider text-[#B9E4FF] uppercase">
                    {project.role} • {project.platform}
                  </p>
                  <h2 className="mt-0.5 font-display text-lg font-bold leading-snug text-white">
                    {project.shortTitle}
                  </h2>
                </div>
              </div>

              {/* Project Body */}
              <div className="flex flex-1 flex-col justify-between space-y-5">
                <div>
                  <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
                    {project.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {project.summary}
                  </p>

                  {/* Key Tech Chips */}
                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.technologies.all.slice(0, 7).map((tech) => (
                      <span
                        key={tech}
                        className="glass-pill rounded-full px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)]"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.technologies.all.length > 7 && (
                      <span className="glass-pill rounded-full px-2.5 py-1 text-[11px] font-semibold text-[var(--accent-highlight)]">
                        +{project.technologies.all.length - 7} lainnya
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Actions */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-white/15 pt-4">
                  <Link
                    to={`/projects/${project.slug}`}
                    data-cursor="button"
                    className="btn-animated-gradient inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white shadow-md transition-transform hover:-translate-y-0.5"
                  >
                    <span>Detail Proyek</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      data-cursor="button"
                      className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#76BFFF]"
                    >
                      <span>Live Website</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                </div>
              </div>
            </motion.article>
          )
        })}
      </motion.div>
    </motion.div>
  )
}
