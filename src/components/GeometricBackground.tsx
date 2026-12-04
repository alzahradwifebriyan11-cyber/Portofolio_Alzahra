import { motion, useTransform } from 'framer-motion'
import { useMouse } from '../context/MouseContext'
import { useTheme } from '../context/ThemeContext'

const floatingParticles = [
  { id: 1, left: '7%', top: '18%', size: 11, duration: 7.5, delay: 0 },
  { id: 2, left: '20%', top: '78%', size: 14, duration: 9.5, delay: 0.8 },
  { id: 3, left: '38%', top: '12%', size: 9, duration: 8, delay: 0.4 },
  { id: 4, left: '64%', top: '86%', size: 13, duration: 9, delay: 1.5 },
  { id: 5, left: '80%', top: '18%', size: 16, duration: 10.5, delay: 0.6 },
  { id: 6, left: '91%', top: '62%', size: 10, duration: 7, delay: 1.2 },
  { id: 7, left: '52%', top: '48%', size: 8, duration: 10, delay: 2.0 },
  { id: 8, left: '12%', top: '46%', size: 10, duration: 8.5, delay: 2.3 },
]

export function GeometricBackground() {
  const { smoothX, smoothY, cursorX, cursorY, isFinePointer, prefersReducedMotion } =
    useMouse()
  const { theme } = useTheme()

  // Multi-depth parallax layers driven by smooth normalized cursor values
  const layerSlowX = useTransform(smoothX, [-1, 1], [-22, 22])
  const layerSlowY = useTransform(smoothY, [-1, 1], [-16, 16])

  const layerMidX = useTransform(smoothX, [-1, 1], [34, -34])
  const layerMidY = useTransform(smoothY, [-1, 1], [26, -26])

  const layerFastX = useTransform(smoothX, [-1, 1], [-52, 52])
  const layerFastY = useTransform(smoothY, [-1, 1], [-38, 38])

  const spotX = useTransform(cursorX, (v) => v - 260)
  const spotY = useTransform(cursorY, (v) => v - 260)

  const isDark = theme === 'dark'

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden select-none"
    >
      {/* Base Layered Blue Gradient */}
      <div
        className="absolute inset-0 transition-colors duration-500"
        style={{
          background: isDark
            ? 'radial-gradient(circle at 18% 18%, #318CE7 0%, #174A86 38%, #12345A 72%, #091B33 100%)'
            : 'radial-gradient(circle at 18% 18%, #FFFFFF 0%, #B9E4FF 38%, #76BFFF 78%, #318CE7 100%)',
        }}
      />

      {/* Continuous Ambient Animated Light Orbs */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1, 1.12, 1],
                x: [0, 24, 0],
                opacity: isDark ? [0.48, 0.72, 0.48] : [0.55, 0.8, 0.55],
              }
        }
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-40 -left-32 h-[540px] w-[540px] rounded-full blur-[105px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(118,191,255,0.52) 0%, rgba(49,140,231,0.16) 60%, transparent 100%)'
            : 'radial-gradient(circle, rgba(255,255,255,0.88) 0%, rgba(185,228,255,0.48) 60%, transparent 100%)',
        }}
      />

      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : {
                scale: [1.06, 0.95, 1.06],
                x: [0, -24, 0],
                opacity: isDark ? [0.36, 0.6, 0.36] : [0.38, 0.62, 0.38],
              }
        }
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -right-32 -bottom-40 h-[620px] w-[620px] rounded-full blur-[115px]"
        style={{
          background: isDark
            ? 'radial-gradient(circle, rgba(49,140,231,0.54) 0%, rgba(23,74,134,0.24) 62%, transparent 100%)'
            : 'radial-gradient(circle, rgba(49,140,231,0.48) 0%, rgba(118,191,255,0.26) 62%, transparent 100%)',
        }}
      />

      {/* Interactive Cursor-Tracking Decorative Light */}
      {isFinePointer && !prefersReducedMotion && (
        <motion.div
          style={{ x: spotX, y: spotY }}
          className="absolute top-0 left-0 h-[520px] w-[520px] rounded-full blur-[90px]"
        >
          <div
            className="h-full w-full rounded-full"
            style={{
              background: isDark
                ? 'radial-gradient(circle, rgba(185,228,255,0.28) 0%, rgba(118,191,255,0.12) 45%, transparent 72%)'
                : 'radial-gradient(circle, rgba(255,255,255,0.72) 0%, rgba(118,191,255,0.24) 48%, transparent 72%)',
            }}
          />
        </motion.div>
      )}

      {/* Layer 1 (Slow Depth): Abstract Low-Poly Geometric Facets */}
      <motion.svg
        style={
          prefersReducedMotion ? undefined : { x: layerSlowX, y: layerSlowY }
        }
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-[-5%] h-[110%] w-[110%]"
      >
        <defs>
          <linearGradient id="polyA" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop
              offset="0%"
              stopColor={isDark ? '#76BFFF' : '#FFFFFF'}
              stopOpacity={isDark ? '0.28' : '0.48'}
            />
            <stop
              offset="100%"
              stopColor={isDark ? '#174A86' : '#318CE7'}
              stopOpacity={isDark ? '0.08' : '0.18'}
            />
          </linearGradient>
          <linearGradient id="polyB" x1="100%" y1="0%" x2="0%" y2="100%">
            <stop
              offset="0%"
              stopColor={isDark ? '#B9E4FF' : '#FFFFFF'}
              stopOpacity={isDark ? '0.25' : '0.55'}
            />
            <stop
              offset="100%"
              stopColor="#318CE7"
              stopOpacity={isDark ? '0.1' : '0.2'}
            />
          </linearGradient>
          <linearGradient id="polyC" x1="0%" y1="100%" x2="100%" y2="0%">
            <stop
              offset="0%"
              stopColor={isDark ? '#12345A' : '#76BFFF'}
              stopOpacity="0.38"
            />
            <stop
              offset="100%"
              stopColor="#B9E4FF"
              stopOpacity={isDark ? '0.2' : '0.48'}
            />
          </linearGradient>
        </defs>

        <polygon points="-40,0 440,0 240,340 -40,220" fill="url(#polyA)" />
        <polygon points="-40,220 240,340 90,680 -40,620" fill="url(#polyC)" />
        <polygon points="240,340 520,160 440,0" fill="url(#polyB)" />

        <polygon points="980,0 1480,0 1480,380 1120,240" fill="url(#polyB)" />
        <polygon points="1120,240 1480,380 1280,720 960,520" fill="url(#polyA)" />
        <polygon points="880,940 1280,720 1480,940" fill="url(#polyC)" />

        <polyline
          points="240,340 520,160 880,260 1120,240"
          fill="none"
          stroke={isDark ? 'rgba(185,228,255,0.26)' : 'rgba(255,255,255,0.58)'}
          strokeWidth="1.3"
        />
        <polyline
          points="90,680 420,760 960,520 1280,720"
          fill="none"
          stroke={isDark ? 'rgba(118,191,255,0.22)' : 'rgba(255,255,255,0.5)'}
          strokeWidth="1.1"
        />
      </motion.svg>

      {/* Layer 2 (Medium Depth): Floating Crystal Polygon Shards */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { x: layerMidX, y: layerMidY }
        }
        className="absolute inset-0"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [-12, 14, -12], rotate: [12, 22, 12] }
          }
          transition={{ duration: 8.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[9%] left-[7%] h-40 w-40 backdrop-blur-md"
          style={{
            clipPath: 'polygon(50% 0%, 100% 38%, 82% 100%, 18% 100%, 0% 38%)',
            background: isDark
              ? 'linear-gradient(135deg, rgba(185,228,255,0.26), rgba(49,140,231,0.1))'
              : 'linear-gradient(135deg, rgba(255,255,255,0.7), rgba(118,191,255,0.26))',
          }}
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [12, -16, 12], rotate: [-10, 2, -10] }
          }
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute right-[6%] bottom-[9%] h-56 w-56"
          style={{
            clipPath: 'polygon(50% 0%, 100% 88%, 0% 100%)',
            background: isDark
              ? 'linear-gradient(155deg, rgba(118,191,255,0.28), rgba(23,74,134,0.18))'
              : 'linear-gradient(155deg, rgba(255,255,255,0.74), rgba(49,140,231,0.24))',
          }}
        />

        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [-8, 14, -8], rotate: [0, 20, 0] }
          }
          transition={{ duration: 11.5, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-[13%] right-[13%] h-32 w-32"
          style={{
            clipPath:
              'polygon(25% 5%, 75% 5%, 100% 50%, 75% 95%, 25% 95%, 0% 50%)',
            background: isDark
              ? 'linear-gradient(145deg, rgba(185,228,255,0.22), rgba(49,140,231,0.08))'
              : 'linear-gradient(145deg, rgba(255,255,255,0.62), rgba(118,191,255,0.22))',
          }}
        />
      </motion.div>

      {/* Layer 3 (Foreground Depth): Glowing Accents & Floating Geometric Particles */}
      <motion.div
        style={
          prefersReducedMotion ? undefined : { x: layerFastX, y: layerFastY }
        }
        className="absolute inset-0"
      >
        <motion.div
          animate={
            prefersReducedMotion
              ? undefined
              : { y: [-10, 12, -10], rotate: [45, 60, 45] }
          }
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute bottom-[15%] left-[11%] h-24 w-24 rounded-xl border"
          style={{
            background: isDark
              ? 'rgba(118,191,255,0.14)'
              : 'rgba(255,255,255,0.48)',
            borderColor: isDark
              ? 'rgba(185,228,255,0.3)'
              : 'rgba(255,255,255,0.8)',
          }}
        />

        {floatingParticles.map((p) => (
          <motion.span
            key={p.id}
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    y: [0, -24, 0],
                    opacity: [0.3, 0.85, 0.3],
                    rotate: [0, 120, 240],
                  }
            }
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            style={{
              left: p.left,
              top: p.top,
              width: p.size,
              height: p.size,
            }}
            className="absolute rounded-[3px] border border-white/50 bg-[#B9E4FF]/30 shadow-[0_0_14px_rgba(118,191,255,0.55)]"
          />
        ))}
      </motion.div>
    </div>
  )
}
