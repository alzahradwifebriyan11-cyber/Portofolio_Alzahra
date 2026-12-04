import { AnimatePresence, motion } from 'framer-motion'
import { FileText, FolderOpen, Mail, X } from 'lucide-react'
import { profileData } from '../data/profile'

interface CvModalProps {
  isOpen: boolean
  onClose: () => void
}

export function CvModal({ isOpen, onClose }: CvModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#091B33]/70 p-4 backdrop-blur-md"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            role="dialog"
            aria-modal="true"
            aria-labelledby="cv-modal-title"
            className="glass-panel relative w-full max-w-md rounded-3xl p-6 text-[var(--text-primary)]"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup dialog CV"
              className="glass-pill absolute top-4 right-4 rounded-full p-2 text-[var(--text-primary)] transition hover:bg-white/20"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#318CE7]/25 text-[#76BFFF] border border-white/25">
                <FileText className="h-5 w-5" />
              </div>
              <div>
                <h3
                  id="cv-modal-title"
                  className="font-display text-lg font-bold"
                >
                  Dokumen CV Belum Terpasang
                </h3>
                <p className="text-xs text-[var(--text-muted)]">
                  Asset siap dihubungkan tanpa membuat CV palsu
                </p>
              </div>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)]">
              File CV resmi milik{' '}
              <strong className="text-[var(--text-primary)]">
                {profileData.name}
              </strong>{' '}
              belum ditemukan di folder asset publik. Letakkan file PDF asli
              Anda pada lokasi berikut agar tombol{' '}
              <span className="font-semibold">DOWNLOAD CV</span> otomatis
              mengunduhnya:
            </p>

            <div className="glass-card mt-4 flex items-center gap-2.5 rounded-2xl px-4 py-3 font-mono text-xs text-[var(--accent-highlight)]">
              <FolderOpen className="h-4 w-4 shrink-0" />
              <span className="break-all">
                public{profileData.assets.cvPdfPath}
              </span>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
              <a
                href={`mailto:${profileData.socials[2].display}?subject=${encodeURIComponent('Permintaan CV - Alzahra Dwi Febriyan')}`}
                className="btn-animated-gradient inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold text-white"
              >
                <Mail className="h-3.5 w-3.5" />
                Minta CV via Email
              </a>
              <button
                type="button"
                onClick={onClose}
                className="glass-pill rounded-full px-4 py-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                Tutup
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

export async function handleDownloadCv(onMissing: () => void) {
  try {
    const res = await fetch(profileData.assets.cvPdfPath, { method: 'HEAD' })
    const contentType = res.headers.get('content-type') ?? ''
    if (res.ok && contentType.includes('pdf')) {
      const link = document.createElement('a')
      link.href = profileData.assets.cvPdfPath
      link.download = profileData.assets.cvFileName
      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)
      return
    }
  } catch {
    // Fallback to modal if unavailable
  }
  onMissing()
}
