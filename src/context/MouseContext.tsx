import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from 'react'
import {
  useMotionValue,
  useReducedMotion,
  useSpring,
  type MotionValue,
} from 'framer-motion'

export type CursorVariant = 'default' | 'pointer' | 'button' | 'card'

interface MouseContextValue {
  /** Normalized cursor position in [-1, 1] with smooth spring interpolation */
  smoothX: MotionValue<number>
  smoothY: MotionValue<number>
  /** Raw viewport coordinates (px) with smooth spring interpolation */
  cursorX: MotionValue<number>
  cursorY: MotionValue<number>
  /** Instant viewport coordinates (px) */
  rawX: MotionValue<number>
  rawY: MotionValue<number>
  isFinePointer: boolean
  prefersReducedMotion: boolean
  cursorVariant: CursorVariant
  setCursorVariant: (variant: CursorVariant) => void
}

const MouseContext = createContext<MouseContextValue | undefined>(undefined)

export function MouseProvider({ children }: { children: ReactNode }) {
  const prefersReducedMotion = Boolean(useReducedMotion())
  const [isFinePointer, setIsFinePointer] = useState(false)
  const [cursorVariant, setCursorVariant] = useState<CursorVariant>('default')

  const normX = useMotionValue(0)
  const normY = useMotionValue(0)
  const rawX = useMotionValue(-100)
  const rawY = useMotionValue(-100)

  const smoothX = useSpring(normX, { stiffness: 110, damping: 24, mass: 0.7 })
  const smoothY = useSpring(normY, { stiffness: 110, damping: 24, mass: 0.7 })

  const cursorX = useSpring(rawX, { stiffness: 420, damping: 32, mass: 0.35 })
  const cursorY = useSpring(rawY, { stiffness: 420, damping: 32, mass: 0.35 })

  useEffect(() => {
    const media = window.matchMedia('(pointer: fine)')
    const updatePointer = () => setIsFinePointer(media.matches)
    updatePointer()
    media.addEventListener('change', updatePointer)
    return () => media.removeEventListener('change', updatePointer)
  }, [])

  useEffect(() => {
    document.body.classList.remove('custom-cursor-enabled')
    if (!isFinePointer || prefersReducedMotion) {
      return
    }

    const handleMouseMove = (event: MouseEvent) => {
      const { clientX, clientY } = event
      const { innerWidth, innerHeight } = window
      rawX.set(clientX)
      rawY.set(clientY)
      normX.set((clientX / Math.max(innerWidth, 1)) * 2 - 1)
      normY.set((clientY / Math.max(innerHeight, 1)) * 2 - 1)

      const target = event.target as HTMLElement | null
      if (!target) return
      const interactive = target.closest(
        'a, button, [role="button"], [data-cursor]'
      ) as HTMLElement | null

      if (interactive) {
        const mode = interactive.dataset.cursor as CursorVariant | undefined
        setCursorVariant(mode ?? 'pointer')
      } else {
        setCursorVariant('default')
      }
    }

    const handleMouseLeave = () => {
      normX.set(0)
      normY.set(0)
      rawX.set(-100)
      rawY.set(-100)
      setCursorVariant('default')
    }

    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    return () => {
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
    }
  }, [isFinePointer, prefersReducedMotion, normX, normY, rawX, rawY])

  return (
    <MouseContext.Provider
      value={{
        smoothX,
        smoothY,
        cursorX,
        cursorY,
        rawX,
        rawY,
        isFinePointer,
        prefersReducedMotion,
        cursorVariant,
        setCursorVariant,
      }}
    >
      {children}
    </MouseContext.Provider>
  )
}

export function useMouse() {
  const ctx = useContext(MouseContext)
  if (!ctx) {
    throw new Error('useMouse must be used within a MouseProvider')
  }
  return ctx
}
