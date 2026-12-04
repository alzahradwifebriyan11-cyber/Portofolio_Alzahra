import { motion } from 'framer-motion'
import {
  ArrowLeft,
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  Cpu,
  ExternalLink,
  Layers,
  MonitorSmartphone,
  UserCheck,
} from 'lucide-react'
import { Link, useParams } from 'react-router-dom'
import { projectsData } from '../data/projects'
import { pageTransition } from '../motion/variants'
import { MagneticButton } from '../components/MagneticButton'

export function ProjectDetailPage() {
  const { slug } = useParams<{ slug: string }>()
  const projectIndex = projectsData.findIndex((p) => p.slug === slug)
  const project = projectIndex >= 0 ? projectsData[projectIndex] : undefined

  if (!project) {
    return (
      <motion.div
        variants={pageTransition}
        initial="initial"
        animate="animate"
        exit="exit"
        className="flex flex-col items-center justify-center py-12 text-center"
      >
        <h1 className="font-display text-2xl font-bold text-[var(--text-primary)]">
          Proyek Tidak Ditemukan
        </h1>
        <p className="mt-2 text-sm text-[var(--text-muted)]">
          Halaman proyek yang Anda tuju tidak tersedia.
        </p>
        <div className="mt-6">
          <MagneticButton to="/projects" variant="primary">
            <ArrowLeft className="h-4 w-4" />
            <span>Kembali ke Daftar Proyek</span>
          </MagneticButton>
        </div>
      </motion.div>
    )
  }

  const nextProject = projectsData[(projectIndex + 1) % projectsData.length]
  const isCompleted = project.status === 'Completed'

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-7"
    >
      {/* Back breadcrumb & status */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Link
          to="/projects"
          data-cursor="button"
          className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#76BFFF]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Kembali ke Projects</span>
        </Link>

        <span
          className={`inline-flex items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold ${
            isCompleted
              ? 'border-emerald-400/50 bg-emerald-500/20 text-emerald-800 dark:text-emerald-200'
              : 'border-[#76BFFF]/50 bg-[#318CE7]/20 text-[var(--accent-highlight)]'
          }`}
        >
          {isCompleted ? (
            <CheckCircle2 className="h-3.5 w-3.5" />
          ) : (
            <Clock className="h-3.5 w-3.5" />
          )}
          <span>{project.status}</span>
        </span>
      </div>

      {/* Hero Banner */}
      <div
        className={`relative overflow-hidden rounded-3xl border border-white/35 bg-gradient-to-br ${project.visualAccent} p-6 text-white sm:p-8`}
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 -right-12 h-48 w-48 rotate-12 rounded-3xl border border-white/25 bg-white/10"
        />

        <div className="relative z-10 max-w-3xl">
          <p className="text-xs font-semibold tracking-wider text-[#B9E4FF] uppercase">
            Project Case Study
          </p>
          <h1 className="mt-2 font-display text-2xl font-bold leading-tight sm:text-3xl">
            {project.title}
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-white/90 sm:text-base">
            {project.summary}
          </p>

          {project.liveUrl && (
            <div className="mt-5">
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="button"
                className="inline-flex items-center gap-2 rounded-full border border-white/45 bg-white/20 px-4 py-2 text-xs font-semibold text-white backdrop-blur-md transition hover:bg-white/30"
              >
                <span>Kunjungi Website Resmi ({project.liveUrl})</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          )}
        </div>
      </div>

      {/* Metadata Cards */}
      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-highlight)]">
            <UserCheck className="h-4 w-4" />
            <span>Role</span>
          </div>
          <p className="mt-1.5 font-display text-base font-bold text-[var(--text-primary)]">
            {project.role}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-highlight)]">
            <MonitorSmartphone className="h-4 w-4" />
            <span>Platform</span>
          </div>
          <p className="mt-1.5 font-display text-base font-bold text-[var(--text-primary)]">
            {project.platform}
          </p>
        </div>

        <div className="glass-card rounded-2xl p-4">
          <div className="flex items-center gap-2 text-xs font-semibold text-[var(--accent-highlight)]">
            <Calendar className="h-4 w-4" />
            <span>Tahun</span>
          </div>
          <p className="mt-1.5 font-display text-base font-bold text-[var(--text-primary)]">
            {project.year}
          </p>
        </div>
      </div>

      {/* Confirmed Features & Tech Stack */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        <div className="glass-card rounded-2xl p-5 lg:col-span-5">
          <div className="flex items-center gap-2">
            <Layers className="h-4 w-4 text-[#76BFFF]" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Fitur & Cakupan Utama
            </h2>
          </div>
          <ul className="mt-4 space-y-2.5">
            {project.knownFeatures.map((feature) => (
              <li
                key={feature}
                className="flex items-start gap-2.5 text-sm text-[var(--text-muted)]"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#76BFFF]" />
                <span>{feature}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="glass-card rounded-2xl p-5 lg:col-span-7">
          <div className="flex items-center gap-2">
            <Cpu className="h-4 w-4 text-[#76BFFF]" />
            <h2 className="font-display text-base font-bold text-[var(--text-primary)]">
              Teknologi Keseluruhan Proyek
            </h2>
          </div>

          <div className="mt-4 space-y-4">
            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
                Frontend / Client
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.technologies.frontend.map((tech) => (
                  <span
                    key={tech}
                    className="glass-pill rounded-full px-3 py-1 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div>
              <p className="text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
                Backend, AI & Infrastructure
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                {project.technologies.backendAndData.map((tech) => (
                  <span
                    key={tech}
                    className="glass-pill rounded-full px-3 py-1 text-xs font-medium text-[var(--text-muted)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Next Project Switcher */}
      <div className="glass-card flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
        <div>
          <p className="text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
            Proyek Berikutnya
          </p>
          <p className="mt-0.5 font-display text-base font-bold text-[var(--text-primary)]">
            {nextProject.title}
          </p>
        </div>
        <MagneticButton to={`/projects/${nextProject.slug}`} variant="primary">
          <span>Buka Detail</span>
          <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </MagneticButton>
      </div>
    </motion.div>
  )
}
