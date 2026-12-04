import { useRef, type ReactNode } from 'react'
import { motion, useMotionValue, useSpring } from 'framer-motion'
import { Link } from 'react-router-dom'
import { useMouse } from '../context/MouseContext'
import { springMagnetic } from '../motion/variants'

interface MagneticButtonProps {
  children: ReactNode
  to?: string
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'secondary' | 'ghost'
  className?: string
  type?: 'button' | 'submit' | 'reset'
  download?: string
  target?: string
  rel?: string
  ariaLabel?: string
  strength?: number
}

export function MagneticButton({
  children,
  to,
  href,
  onClick,
  variant = 'primary',
  className = '',
  type = 'button',
  download,
  target,
  rel,
  ariaLabel,
  strength = 0.28,
}: MagneticButtonProps) {
  const ref = useRef<HTMLDivElement>(null)
  const { isFinePointer, prefersReducedMotion } = useMouse()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, springMagnetic)
  const y = useSpring(rawY, springMagnetic)

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isFinePointer || prefersReducedMotion || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const offsetX = e.clientX - (rect.left + rect.width / 2)
    const offsetY = e.clientY - (rect.top + rect.height / 2)
    rawX.set(offsetX * strength)
    rawY.set(offsetY * strength)
  }

  const handleMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const baseStyles =
    'group relative inline-flex cursor-pointer items-center justify-center gap-2.5 rounded-full font-semibold tracking-wide transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76BFFF] active:scale-[0.98]'

  const variantStyles = {
    primary:
      'btn-animated-gradient px-6 py-3.5 text-sm text-white shadow-[0_10px_28px_-6px_rgba(49,140,231,0.55)] border border-white/35 hover:-translate-y-0.5',
    secondary:
      'glass-pill px-6 py-3.5 text-sm text-[var(--text-primary)] hover:border-[#76BFFF]/70 hover:bg-[#318CE7]/15 hover:shadow-[0_10px_28px_-8px_rgba(118,191,255,0.45)] hover:-translate-y-0.5',
    ghost:
      'px-4 py-2.5 text-sm text-[var(--text-secondary)] hover:text-[var(--text-primary)]',
  }[variant]

  return (
    <motion.div
      ref={ref}
      style={prefersReducedMotion ? undefined : { x, y }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="inline-block"
    >
      {to ? (
        <Link
          to={to}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {children}
        </Link>
      ) : href ? (
        <a
          href={href}
          onClick={onClick}
          download={download}
          target={target}
          rel={rel}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {children}
        </a>
      ) : (
        <button
          type={type}
          onClick={onClick}
          aria-label={ariaLabel}
          className={`${baseStyles} ${variantStyles} ${className}`}
        >
          {children}
        </button>
      )}
    </motion.div>
  )
}
