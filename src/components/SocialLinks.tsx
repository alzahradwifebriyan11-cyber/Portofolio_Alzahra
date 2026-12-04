import { motion } from 'framer-motion'
import { Github, Linkedin, Mail } from 'lucide-react'
import { profileData } from '../data/profile'

export function WhatsAppIcon({
  className = 'h-4 w-4 sm:h-5 sm:w-5',
  strokeWidth = 1.9,
}: {
  className?: string
  strokeWidth?: number
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M3 21l1.65-3.8a9 9 0 1 1 3.4 2.9L3 21" />
      <path d="M9 10a.5.5 0 0 0 1 0V9a.5.5 0 0 0-1 0v1a5 5 0 0 0 5 5h1a.5.5 0 0 0 0-1h-1a.5.5 0 0 0 0 1" />
    </svg>
  )
}

const iconMap = {
  linkedin: Linkedin,
  github: Github,
  email: Mail,
  whatsapp: WhatsAppIcon,
} as const

interface SocialLinksProps {
  className?: string
  showLabels?: boolean
}

export function SocialLinks({
  className = '',
  showLabels = false,
}: SocialLinksProps) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
      {profileData.socials.map((item) => {
        const Icon = iconMap[item.id]
        const isExternal = item.id !== 'email'

        return (
          <motion.a
            key={item.id}
            href={item.href}
            target={isExternal ? '_blank' : undefined}
            rel={isExternal ? 'noopener noreferrer' : undefined}
            aria-label={item.label}
            title={`${item.label}: ${item.display}`}
            whileHover={{ y: -3, scale: 1.08, rotate: -4 }}
            whileTap={{ scale: 0.94 }}
            transition={{ type: 'spring', stiffness: 360, damping: 18 }}
            className="glass-pill group inline-flex items-center gap-2 rounded-full p-3 text-[var(--text-primary)] transition-colors duration-300 hover:border-[#76BFFF] hover:bg-[#318CE7]/25 hover:text-[var(--accent-highlight)] hover:shadow-[0_0_22px_rgba(118,191,255,0.45)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76BFFF]"
          >
            <Icon className="h-4 w-4 sm:h-5 sm:w-5" strokeWidth={1.9} />
            {showLabels && (
              <span className="pr-1 text-xs font-semibold">{item.label}</span>
            )}
          </motion.a>
        )
      })}
    </div>
  )
}
