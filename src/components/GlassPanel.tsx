import type { ReactNode } from 'react'
import { motion, useTransform } from 'framer-motion'
import { useMouse } from '../context/MouseContext'
import { panelEntrance } from '../motion/variants'

interface GlassPanelProps {
  children: ReactNode
  className?: string
}

export function GlassPanel({ children, className = '' }: GlassPanelProps) {
  const { smoothX, smoothY, isFinePointer, prefersReducedMotion } = useMouse()

  // Subtle 3D tilt following cursor position
  const rotateY = useTransform(smoothX, [-1, 1], [-2.6, 2.6])
  const rotateX = useTransform(smoothY, [-1, 1], [2.2, -2.2])
  const sheenX = useTransform(smoothX, [-1, 1], ['25%', '75%'])
  const sheenY = useTransform(smoothY, [-1, 1], ['18%', '68%'])

  const enableTilt = isFinePointer && !prefersReducedMotion

  return (
    <div style={{ perspective: 1400 }} className="w-full">
      <motion.section
        variants={panelEntrance}
        initial="hidden"
        animate="visible"
        style={
          enableTilt
            ? {
                rotateX,
                rotateY,
                transformStyle: 'preserve-3d',
              }
            : undefined
        }
        className={`glass-panel relative overflow-hidden rounded-[28px] md:rounded-[34px] ${className}`}
      >
        {/* Subtle inner specular sheen tracking mouse */}
        {enableTilt && (
          <motion.div
            aria-hidden="true"
            style={{
              background:
                'radial-gradient(620px circle at 50% 50%, rgba(255,255,255,0.16), transparent 65%)',
              left: sheenX,
              top: sheenY,
              translateX: '-50%',
              translateY: '-50%',
            }}
            className="pointer-events-none absolute h-[640px] w-[640px] opacity-75 transition-opacity duration-300"
          />
        )}

        {/* Top hairline highlight */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-white/70 to-transparent"
        />

        <div className="relative z-10">{children}</div>
      </motion.section>
    </div>
  )
}
