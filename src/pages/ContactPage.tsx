import { useState, type FormEvent } from 'react'
import { motion } from 'framer-motion'
import {
  Check,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Send,
} from 'lucide-react'
import { profileData } from '../data/profile'
import { pageTransition } from '../motion/variants'
import { MagneticButton } from '../components/MagneticButton'
import { WhatsAppIcon } from '../components/SocialLinks'

export function ContactPage() {
  const [senderName, setSenderName] = useState('')
  const [subject, setSubject] = useState('Peluang PKL Januari 2027 — Frontend Developer')
  const [message, setMessage] = useState('')
  const [copied, setCopied] = useState(false)

  const emailAddress = profileData.socials[2].display

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(emailAddress)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 2200)
    } catch {
      // Fallback ignored if clipboard blocked
    }
  }

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault()
    const bodyText = `Halo Alzahra,\n\nNama: ${senderName || '-'}\n\n${message || 'Saya ingin berdiskusi mengenai peluang kolaborasi atau Praktik Kerja Lapangan (PKL).'}\n`
    const mailtoUrl = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyText)}`
    window.location.href = mailtoUrl
  }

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
          <Mail className="h-3.5 w-3.5" />
          <span>Get In Touch</span>
        </span>
        <h1 className="mt-3 font-display text-2xl font-bold text-[var(--text-primary)] sm:text-3xl">
          Mari Berkolaborasi
        </h1>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed text-[var(--text-muted)]">
          Terbuka untuk diskusi proyek web, kolaborasi tim, maupun kesempatan{' '}
          <strong className="text-[var(--text-primary)]">
            Praktik Kerja Lapangan (PKL) Januari 2027
          </strong>{' '}
          sebagai Frontend Developer.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
        {/* Direct Channels */}
        <div className="space-y-4 lg:col-span-5">
          <div className="glass-card rounded-2xl p-5">
            <div className="flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
              <MapPin className="h-4 w-4" />
              <span>Profil & Ketersediaan</span>
            </div>
            <p className="mt-2 font-display text-base font-bold text-[var(--text-primary)]">
              {profileData.name}
            </p>
            <p className="mt-1 text-xs text-[var(--text-secondary)]">
              {profileData.studyProgram} • {profileData.institution}
            </p>
            <p className="mt-1 text-xs text-[var(--text-muted)]">
              {profileData.location} • {profileData.phone}
            </p>
            <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#76BFFF]/40 bg-[#318CE7]/15 px-3 py-1 text-[11px] font-semibold text-[var(--accent-highlight)]">
              <span className="h-2 w-2 rounded-full bg-[#76BFFF]" />
              {profileData.internshipTarget}
            </p>
          </div>

          {/* Email Copy Card */}
          <div className="glass-card rounded-2xl p-5">
            <p className="text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase">
              Email Resmi
            </p>
            <p className="mt-1.5 break-all font-mono text-xs text-[var(--text-primary)] sm:text-sm">
              {emailAddress}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                data-cursor="button"
                className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#76BFFF]"
              >
                {copied ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-400" />
                    <span>Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>Salin Email</span>
                  </>
                )}
              </button>
              <a
                href={`mailto:${emailAddress}`}
                data-cursor="button"
                className="glass-pill inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold text-[var(--text-primary)] transition hover:border-[#76BFFF]"
              >
                <Mail className="h-3.5 w-3.5" />
                <span>Buka Email App</span>
              </a>
            </div>
          </div>

          {/* LinkedIn & GitHub */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
            <a
              href={profileData.socials[0].href}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="button"
              className="glass-card flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-[#76BFFF]"
            >
              <div className="flex items-center gap-3">
                <Linkedin className="h-5 w-5 text-[#76BFFF]" />
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    LinkedIn
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    Alzahra Dwi Febriyan
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />
            </a>

            <a
              href={profileData.socials[1].href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-[#76BFFF]"
            >
              <div className="flex items-center gap-3">
                <Github className="h-5 w-5 text-[#76BFFF]" />
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    GitHub
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    alzahradwifebebriyan11-cyber
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />
            </a>

            <a
              href={profileData.socials[3].href}
              target="_blank"
              rel="noopener noreferrer"
              className="glass-card flex items-center justify-between rounded-2xl p-4 transition hover:-translate-y-0.5 hover:border-[#76BFFF]"
            >
              <div className="flex items-center gap-3">
                <WhatsAppIcon className="h-5 w-5 text-[#76BFFF]" strokeWidth={1.9} />
                <div>
                  <p className="text-sm font-bold text-[var(--text-primary)]">
                    WhatsApp
                  </p>
                  <p className="text-[11px] text-[var(--text-muted)]">
                    {profileData.socials[3].display}
                  </p>
                </div>
              </div>
              <ExternalLink className="h-4 w-4 text-[var(--text-muted)]" />
            </a>
          </div>
        </div>

        {/* Interactive Email Draft Form (mailto, zero backend needed) */}
        <form
          onSubmit={handleSubmit}
          className="glass-card flex flex-col justify-between space-y-4 rounded-3xl p-6 lg:col-span-7"
        >
          <div className="space-y-4">
            <h2 className="font-display text-lg font-bold text-[var(--text-primary)]">
              Kirim Pesan Langsung
            </h2>

            <div>
              <label
                htmlFor="contact-name"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Nama / Instansi
              </label>
              <input
                id="contact-name"
                type="text"
                value={senderName}
                onChange={(e) => setSenderName(e.target.value)}
                placeholder="Contoh: Tim Rekrutmen / Nama Anda"
                className="glass-pill w-full rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[#76BFFF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-subject"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Subjek
              </label>
              <input
                id="contact-subject"
                type="text"
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="glass-pill w-full rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[#76BFFF] focus:outline-none"
              />
            </div>

            <div>
              <label
                htmlFor="contact-message"
                className="mb-1.5 block text-xs font-semibold text-[var(--text-secondary)]"
              >
                Pesan
              </label>
              <textarea
                id="contact-message"
                rows={4}
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Tuliskan detail kebutuhan PKL, proyek, atau kolaborasi..."
                className="glass-pill w-full resize-none rounded-2xl px-4 py-3 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)]/60 focus:border-[#76BFFF] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-2">
            <p className="text-[11px] text-[var(--text-muted)]">
              Membuka aplikasi email Anda langsung ke {emailAddress}
            </p>
            <MagneticButton type="submit" variant="primary">
              <span>Kirim via Email</span>
              <Send className="h-4 w-4" />
            </MagneticButton>
          </div>
        </form>
      </div>
    </motion.div>
  )
}
