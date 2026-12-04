import { useState } from 'react'
import { motion, useTransform } from 'framer-motion'
import { Code2, Sparkles, UserCheck } from 'lucide-react'
import { profileData } from '../data/profile'
import { useMouse } from '../context/MouseContext'
import { smoothEase } from '../motion/variants'

export function ProfilePortrait() {
  const [imageAvailable, setImageAvailable] = useState(true)
  const { smoothX, smoothY, isFinePointer, prefersReducedMotion } = useMouse()

  const parallaxX = useTransform(smoothX, [-1, 1], [-12, 12])
  const parallaxY = useTransform(smoothY, [-1, 1], [-10, 10])
  const innerX = useTransform(smoothX, [-1, 1], [6, -6])
  const innerY = useTransform(smoothY, [-1, 1], [6, -6])

  const enableParallax = isFinePointer && !prefersReducedMotion

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94, y: 18 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2, ease: smoothEase }}
      style={enableParallax ? { x: parallaxX, y: parallaxY } : undefined}
      className="relative mx-auto w-full max-w-[290px] sm:max-w-[320px] lg:max-w-[340px]"
    >
      {/* Ambient aura behind portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-4 rounded-[34px] bg-gradient-to-tr from-[#318CE7]/40 via-[#76BFFF]/25 to-white/30 opacity-80 blur-2xl"
      />

      {/* Portrait rounded rectangular glass frame */}
      <motion.div
        whileHover={prefersReducedMotion ? undefined : { scale: 1.025, y: -4 }}
        transition={{ type: 'spring', stiffness: 260, damping: 20 }}
        className="glass-card group relative aspect-[3/4] w-full overflow-hidden rounded-[26px] border border-white/55 p-2.5 shadow-[0_24px_55px_-15px_rgba(18,52,90,0.55),0_0_28px_rgba(118,191,255,0.28)]"
      >
        <div className="relative h-full w-full overflow-hidden rounded-[20px] border border-white/30 bg-gradient-to-br from-[#174A86]/75 via-[#12345A]/85 to-[#318CE7]/55">
          {imageAvailable ? (
            <motion.img
              style={
                enableParallax
                  ? { x: innerX, y: innerY, scale: 1.05 }
                  : undefined
              }
              src={profileData.assets.profileImagePath}
              alt={`Foto profil ${profileData.name}`}
              onError={() => setImageAvailable(false)}
              className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <div className="relative flex h-full w-full flex-col items-center justify-between p-6 text-center text-white">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/30 bg-white/10 px-3 py-1 text-[11px] font-medium text-[#B9E4FF] backdrop-blur-md">
                <Sparkles className="h-3.5 w-3.5" />
                <span>PKL Ready • Jan 2027</span>
              </div>

              <motion.div
                style={enableParallax ? { x: innerX, y: innerY } : undefined}
                className="relative flex flex-col items-center"
              >
                <div className="relative flex h-28 w-28 items-center justify-center rounded-3xl border border-white/40 bg-gradient-to-br from-white/25 via-[#76BFFF]/20 to-[#174A86]/40 shadow-[0_12px_36px_rgba(118,191,255,0.35)] backdrop-blur-xl">
                  <div className="absolute -inset-2 rounded-[28px] border border-[#B9E4FF]/30" />
                  <span className="font-display text-3xl font-bold tracking-wider text-white drop-shadow">
                    ADF
                  </span>
                  <div className="absolute -right-2 -bottom-2 flex h-8 w-8 items-center justify-center rounded-xl border border-white/40 bg-[#318CE7] text-white shadow-lg">
                    <Code2 className="h-4 w-4" />
                  </div>
                </div>

                <p className="mt-4 font-display text-sm font-bold tracking-wider text-white">
                  ALZAHRA DWI FEBRIYAN
                </p>
                <p className="mt-1 text-xs text-[#B9E4FF]">
                  D3 Manajemen Informatika
                </p>
                <p className="text-[11px] text-white/75">
                  Politeknik Negeri Lampung
                </p>
              </motion.div>

              <div className="w-full rounded-xl border border-white/20 bg-white/10 px-3 py-2 text-[10px] leading-relaxed text-white/80 backdrop-blur-md">
                <span className="inline-flex items-center gap-1 font-semibold text-[#B9E4FF]">
                  <UserCheck className="h-3 w-3" /> Foto Portrait Siap Dipasang
                </span>
                <div className="mt-0.5 font-mono text-[9.5px] text-white/70">
                  public/assets/images/profile.jpg
                </div>
              </div>
            </div>
          )}

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-[#12345A]/30 via-transparent to-white/20 opacity-75 transition-opacity duration-300 group-hover:opacity-90"
          />
        </div>
      </motion.div>
    </motion.div>
  )
}
