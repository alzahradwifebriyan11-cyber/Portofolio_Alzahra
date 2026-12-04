import type { Variants, Transition } from 'framer-motion'

export const smoothEase: [number, number, number, number] = [0.22, 1, 0.36, 1]

export const springGentle: Transition = {
  type: 'spring',
  stiffness: 180,
  damping: 22,
  mass: 0.8,
}

export const springMagnetic: Transition = {
  type: 'spring',
  stiffness: 260,
  damping: 18,
  mass: 0.5,
}

export const panelEntrance: Variants = {
  hidden: {
    opacity: 0,
    y: 24,
    scale: 0.975,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.75,
      ease: smoothEase,
    },
  },
}

export const heroStaggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.09,
      delayChildren: 0.14,
    },
  },
}

export const heroTextReveal: Variants = {
  hidden: {
    opacity: 0,
    y: 22,
    filter: 'blur(6px)',
  },
  visible: {
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: {
      duration: 0.65,
      ease: smoothEase,
    },
  },
}

export const fadeUpItem: Variants = {
  hidden: {
    opacity: 0,
    y: 18,
  },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.55,
      ease: smoothEase,
    },
  },
}

export const staggerGrid: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.08,
    },
  },
}

export const pageTransition: Variants = {
  initial: {
    opacity: 0,
    y: 14,
    scale: 0.99,
  },
  animate: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.42,
      ease: smoothEase,
    },
  },
  exit: {
    opacity: 0,
    y: -10,
    scale: 0.992,
    transition: {
      duration: 0.25,
      ease: smoothEase,
    },
  },
}

export const scrollRevealViewport = {
  once: true,
  amount: 0.2,
}
