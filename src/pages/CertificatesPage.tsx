import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Award, Cpu, Eye, FileBadge2, X } from 'lucide-react'
import { certificatesData, type CertificateItem } from '../data/certificates'
import { fadeUpItem, pageTransition, staggerGrid } from '../motion/variants'

type FilterCategory = 'Semua' | 'Dicoding' | 'IBM SkillsBuild'

const categories: FilterCategory[] = ['Semua', 'Dicoding', 'IBM SkillsBuild']

export function CertificatesPage() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('Semua')
  const [selectedCert, setSelectedCert] = useState<CertificateItem | null>(null)

  const filtered =
    activeCategory === 'Semua'
      ? certificatesData
      : certificatesData.filter((c) => c.category === activeCategory)

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="space-y-7"
    >
      <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
        <div>
          <span className="glass-pill inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
            <Award className="h-3.5 w-3.5" />
            <span>Verified Certifications</span>
          </span>
          <h1 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
            Sertifikat & Kredensial
          </h1>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
            Daftar sertifikasi dan kredensial pembelajaran resmi dari Dicoding
            dan IBM SkillsBuild yang tercatat pada CV.
          </p>
        </div>

        {/* Category filter pills */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat) => {
            const isSelected = activeCategory === cat
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCategory(cat)}
                className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                  isSelected
                    ? 'btn-animated-gradient text-white shadow-md'
                    : 'glass-pill text-[var(--text-primary)] hover:border-[#76BFFF]'
                }`}
              >
                {cat}
              </button>
            )
          })}
        </div>
      </div>

      {/* Certificates Grid */}
      <motion.div
        variants={staggerGrid}
        initial="hidden"
        animate="visible"
        className="grid grid-cols-1 gap-5 sm:grid-cols-2"
      >
        {filtered.map((item) => {
          const isIbm = item.category === 'IBM SkillsBuild'
          return (
            <motion.article
              key={item.id}
              variants={fadeUpItem}
              whileHover={{ y: -5 }}
              className="glass-card flex flex-col justify-between rounded-3xl p-5 transition-all hover:border-[#76BFFF]/70 hover:shadow-[0_18px_40px_-14px_rgba(49,140,231,0.4)]"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/35 bg-[#318CE7]/25 text-[#76BFFF]">
                    {isIbm ? (
                      <Cpu className="h-5 w-5" />
                    ) : (
                      <FileBadge2 className="h-5 w-5" />
                    )}
                  </span>
                  <span className="glass-pill rounded-full px-3 py-1 font-mono text-[11px] font-semibold text-[var(--text-secondary)]">
                    {item.year}
                  </span>
                </div>

                <p className="mt-4 text-[11px] font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
                  {item.issuer} • {item.focus}
                </p>
                <h2 className="mt-1 font-display text-base font-bold text-[var(--text-primary)]">
                  {item.title}
                </h2>
                <p className="mt-2.5 text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.description}
                </p>
              </div>

              <div className="mt-5 border-t border-white/15 pt-4">
                <button
                  type="button"
                  onClick={() => setSelectedCert(item)}
                  className="glass-pill inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#76BFFF] hover:bg-[#318CE7]/20"
                >
                  <Eye className="h-3.5 w-3.5" />
                  <span>Lihat Ringkasan</span>
                </button>
              </div>
            </motion.article>
          )
        })}
      </motion.div>

      {/* Certificate Detail Modal */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#091B33]/70 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              className="glass-panel relative w-full max-w-lg rounded-3xl p-6 text-[var(--text-primary)]"
            >
              <button
                type="button"
                onClick={() => setSelectedCert(null)}
                aria-label="Tutup detail sertifikat"
                className="glass-pill absolute top-4 right-4 cursor-pointer rounded-full p-2 text-[var(--text-primary)]"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="glass-pill inline-flex rounded-full px-3 py-1 text-[11px] font-semibold text-[var(--accent-highlight)]">
                {selectedCert.issuer} • {selectedCert.year}
              </span>
              <h3 className="mt-3 font-display text-xl font-bold">
                {selectedCert.title}
              </h3>
              <p className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                Bidang: {selectedCert.focus}
              </p>

              <div className="glass-card mt-4 rounded-2xl p-5 text-sm leading-relaxed text-[var(--text-muted)]">
                {selectedCert.description}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
