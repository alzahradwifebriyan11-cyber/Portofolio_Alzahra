import { useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowRight,
  BookOpen,
  Calendar,
  Code2,
  Database,
  Download,
  GraduationCap,
  Layers,
  Sparkles,
  Users,
  Wrench,
} from 'lucide-react'
import { profileData } from '../data/profile'
import {
  fadeUpItem,
  pageTransition,
  scrollRevealViewport,
  staggerGrid,
} from '../motion/variants'
import { MagneticButton } from '../components/MagneticButton'
import { CvModal, handleDownloadCv } from '../components/CvModal'

const skillIcons = [Code2, Layers, Database, Wrench]

export function AboutPage() {
  const [cvModalOpen, setCvModalOpen] = useState(false)

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-7"
    >
      {/* Header */}
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
            Tentang Saya
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Mengenal {profileData.name}
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {profileData.cvSummary}
          </p>
        </div>

        <div className="flex flex-wrap gap-3">
          <MagneticButton
            variant="secondary"
            onClick={() =>
              void handleDownloadCv(() => setCvModalOpen(true))
            }
          >
            <Download className="h-4 w-4" />
            <span>DOWNLOAD CV</span>
          </MagneticButton>
        </div>
      </div>

      {/* Education, Organization & PKL Readiness */}
      <motion.div
        variants={staggerGrid}
        initial="hidden"
        whileInView="visible"
        viewport={scrollRevealViewport}
        className="grid grid-cols-1 gap-4 md:grid-cols-3"
      >
        {/* Education */}
        <motion.div
          variants={fadeUpItem}
          whileHover={{ y: -3 }}
          className="glass-card rounded-2xl p-5 transition-shadow hover:shadow-[0_14px_34px_-10px_rgba(118,191,255,0.35)]"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/35 bg-[#318CE7]/25 text-[#76BFFF]">
              <GraduationCap className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
                Pendidikan ({profileData.period})
              </p>
              <h2 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                {profileData.institution}
              </h2>
              <p className="text-xs font-medium text-[var(--text-secondary)]">
                {profileData.studyProgram} • {profileData.department}
              </p>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap gap-2">
            <span className="glass-pill rounded-full px-3 py-1 text-[11px] font-semibold text-[var(--text-primary)]">
              IPK: {profileData.gpa}
            </span>
            <span className="glass-pill rounded-full px-3 py-1 text-[11px] font-medium text-[var(--text-secondary)]">
              {profileData.semester}
            </span>
          </div>

          <div className="mt-3 flex items-start gap-2 text-xs text-[var(--text-muted)]">
            <BookOpen className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#76BFFF]" />
            <span>
              Mata Kuliah: {profileData.relevantCourses.join(', ')}
            </span>
          </div>
        </motion.div>

        {/* Organization */}
        <motion.div
          variants={fadeUpItem}
          whileHover={{ y: -3 }}
          className="glass-card rounded-2xl p-5 transition-shadow hover:shadow-[0_14px_34px_-10px_rgba(118,191,255,0.35)]"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/35 bg-[#318CE7]/25 text-[#76BFFF]">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
                Organisasi ({profileData.organization.period})
              </p>
              <h2 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                {profileData.organization.name}
              </h2>
              <p className="mt-1 text-xs leading-relaxed font-medium text-[var(--text-secondary)]">
                {profileData.organization.role}
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
            Berperan aktif dalam koordinasi pengembangan anggota, komunikasi
            lintas tim, dan pelaksanaan program kerja organisasi mahasiswa.
          </p>
        </motion.div>

        {/* PKL Readiness */}
        <motion.div
          variants={fadeUpItem}
          whileHover={{ y: -3 }}
          className="glass-card rounded-2xl p-5 transition-shadow hover:shadow-[0_14px_34px_-10px_rgba(118,191,255,0.35)]"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/35 bg-[#318CE7]/25 text-[#76BFFF]">
              <Calendar className="h-5 w-5" />
            </div>
            <div>
              <p className="text-[11px] font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
                Tujuan PKL
              </p>
              <h2 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                Siap PKL — Januari 2027
              </h2>
              <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                Frontend Developer & Web Development
              </p>
            </div>
          </div>
          <p className="mt-4 text-xs leading-relaxed text-[var(--text-muted)]">
            Siap berkontribusi mengembangkan website, antarmuka pengguna
            responsif, serta berkolaborasi dalam tim engineering profesional.
          </p>
        </motion.div>
      </motion.div>

      {/* Technical Skills from CV */}
      <div>
        <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
          Kemampuan Teknis
        </h2>
        <motion.div
          variants={staggerGrid}
          initial="hidden"
          whileInView="visible"
          viewport={scrollRevealViewport}
          className="mt-3.5 grid grid-cols-1 gap-4 sm:grid-cols-2"
        >
          {profileData.technicalSkills.map((group, idx) => {
            const Icon = skillIcons[idx] ?? Code2
            return (
              <motion.div
                key={group.title}
                variants={fadeUpItem}
                whileHover={{ y: -3 }}
                className="glass-card rounded-2xl p-5"
              >
                <div className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 text-[#76BFFF]" />
                  <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                    {group.title}
                  </h3>
                </div>
                <div className="mt-3 flex flex-wrap gap-2">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="glass-pill rounded-full px-3 py-1 text-xs font-medium text-[var(--text-primary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>

      {/* Soft Skills */}
      <div className="glass-card rounded-2xl p-5">
        <div className="flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-[#76BFFF]" />
          <h2 className="font-display text-sm font-bold text-[var(--text-primary)]">
            Soft Skills
          </h2>
        </div>
        <div className="mt-3 flex flex-wrap gap-2">
          {profileData.softSkills.map((skill) => (
            <span
              key={skill}
              className="glass-pill rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--text-secondary)]"
            >
              {skill}
            </span>
          ))}
        </div>
      </div>

      {/* Bottom CTA */}
      <div className="glass-card flex flex-col items-start justify-between gap-4 rounded-2xl p-5 sm:flex-row sm:items-center">
        <div>
          <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
            Ingin melihat implementasi proyek & sertifikasi?
          </h3>
          <p className="text-xs text-[var(--text-muted)]">
            Jelajahi proyek website sekolah, aplikasi AI berbasis Flutter, dan
            sertifikasi Dicoding serta IBM SkillsBuild.
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <MagneticButton to="/projects" variant="primary">
            <span>Lihat Proyek</span>
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </MagneticButton>
          <MagneticButton to="/certificates" variant="secondary">
            <span>Sertifikasi</span>
          </MagneticButton>
        </div>
      </div>

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </motion.div>
  )
}
