import { useState } from 'react'
import { NavLink, useLocation } from 'react-router-dom'
import { motion, AnimatePresence } from 'framer-motion'
import {
  Home,
  User,
  FolderGit2,
  Award,
  Mail,
  type LucideIcon,
} from 'lucide-react'
import { useMouse } from '../context/MouseContext'

interface NavItem {
  path: string
  label: string
  icon: LucideIcon
  matchPrefix?: string
}

const navItems: NavItem[] = [
  { path: '/', label: 'Home', icon: Home },
  { path: '/about', label: 'About', icon: User },
  {
    path: '/projects',
    label: 'Projects',
    icon: FolderGit2,
    matchPrefix: '/projects',
  },
  { path: '/certificates', label: 'Certificates', icon: Award },
  { path: '/contact', label: 'Contact', icon: Mail },
]

export function SidebarNav() {
  const location = useLocation()
  const [hoveredPath, setHoveredPath] = useState<string | null>(null)
  const { prefersReducedMotion } = useMouse()

  const checkActive = (item: NavItem) => {
    if (item.matchPrefix) {
      return (
        location.pathname === item.path ||
        location.pathname.startsWith(`${item.matchPrefix}/`)
      )
    }
    return location.pathname === item.path
  }

  return (
    <>
      {/* Desktop Left Floating Vertical Capsule Sidebar */}
      <motion.aside
        initial={prefersReducedMotion ? false : { opacity: 0, x: -24 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        aria-label="Navigasi Utama"
        className="relative z-30 hidden shrink-0 lg:flex lg:flex-col lg:items-center"
      >
        <nav className="glass-sidebar flex flex-col items-center gap-3 rounded-full px-2.5 py-4">
          {navItems.map((item) => {
            const Icon = item.icon
            const isActive = checkActive(item)
            const isHovered = hoveredPath === item.path

            return (
              <div
                key={item.path}
                className="relative flex items-center"
                onMouseEnter={() => setHoveredPath(item.path)}
                onMouseLeave={() => setHoveredPath(null)}
              >
                <NavLink
                  to={item.path}
                  data-cursor="button"
                  aria-label={item.label}
                  className="group relative flex h-12 w-12 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#76BFFF]"
                >
                  {/* Active pill indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="activeNavIndicator"
                      transition={{
                        type: 'spring',
                        stiffness: 340,
                        damping: 26,
                      }}
                      className="absolute inset-0 rounded-full shadow-[0_6px_22px_rgba(49,140,231,0.55)]"
                      style={{ background: 'var(--nav-active-bg)' }}
                    />
                  )}

                  {/* Subtle hover ring when inactive */}
                  {!isActive && (
                    <span className="absolute inset-0 rounded-full border border-transparent bg-white/0 transition-all duration-300 group-hover:border-white/40 group-hover:bg-white/15" />
                  )}

                  <motion.span
                    animate={
                      prefersReducedMotion
                        ? undefined
                        : isHovered
                          ? { scale: 1.14, rotate: isActive ? 0 : -6 }
                          : { scale: 1, rotate: 0 }
                    }
                    transition={{ type: 'spring', stiffness: 360, damping: 20 }}
                    className="relative z-10 flex items-center justify-center"
                    style={{
                      color: isActive
                        ? 'var(--nav-active-color)'
                        : 'var(--nav-icon-color)',
                    }}
                  >
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </motion.span>
                </NavLink>

                {/* Tooltip on hover */}
                <AnimatePresence>
                  {isHovered && (
                    <motion.div
                      initial={{ opacity: 0, x: -6, scale: 0.92 }}
                      animate={{ opacity: 1, x: 6, scale: 1 }}
                      exit={{ opacity: 0, x: -4, scale: 0.92 }}
                      transition={{ duration: 0.18 }}
                      role="tooltip"
                      className="pointer-events-none absolute left-full z-50 ml-2.5 whitespace-nowrap rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wide shadow-lg"
                      style={{
                        backgroundColor: 'var(--tooltip-bg)',
                        color: 'var(--tooltip-text)',
                      }}
                    >
                      {item.label}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </nav>
      </motion.aside>

      {/* Mobile & Tablet Floating Bottom Capsule Navigation */}
      <nav
        aria-label="Navigasi Mobile"
        className="glass-sidebar fixed right-4 bottom-4 left-4 z-40 mx-auto flex max-w-md items-center justify-around rounded-full px-3 py-2 lg:hidden"
      >
        {navItems.map((item) => {
          const Icon = item.icon
          const isActive = checkActive(item)

          return (
            <NavLink
              key={item.path}
              to={item.path}
              aria-label={item.label}
              className="relative flex flex-col items-center justify-center gap-0.5 rounded-full px-3 py-2 transition-transform active:scale-95"
            >
              {isActive && (
                <motion.span
                  layoutId="activeMobileNavIndicator"
                  transition={{ type: 'spring', stiffness: 340, damping: 26 }}
                  className="absolute inset-0 rounded-full shadow-[0_4px_16px_rgba(49,140,231,0.5)]"
                  style={{ background: 'var(--nav-active-bg)' }}
                />
              )}
              <Icon
                className="relative z-10 h-4 w-4 sm:h-5 sm:w-5"
                strokeWidth={1.9}
                style={{
                  color: isActive
                    ? 'var(--nav-active-color)'
                    : 'var(--nav-icon-color)',
                }}
              />
              <span
                className="relative z-10 text-[10px] font-medium"
                style={{
                  color: isActive
                    ? 'var(--nav-active-color)'
                    : 'var(--nav-icon-color)',
                }}
              >
                {item.label}
              </span>
            </NavLink>
          )
        })}
      </nav>
    </>
  )
}
