import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { GeometricBackground } from './GeometricBackground'
import { SidebarNav } from './SidebarNav'
import { GlassPanel } from './GlassPanel'
import { ThemeSwitcher } from './ThemeSwitcher'

interface PortfolioLayoutProps {
  children: ReactNode
}

export function PortfolioLayout({ children }: PortfolioLayoutProps) {
  return (
    <div className="relative min-h-screen w-full overflow-x-hidden px-4 pt-5 pb-24 sm:px-6 md:px-10 lg:flex lg:items-center lg:justify-center lg:py-8">
      <GeometricBackground />

      <div className="relative z-10 mx-auto flex w-full max-w-[1220px] flex-col items-stretch gap-5 lg:flex-row lg:items-center lg:gap-6">
        {/* Left Floating Capsule Navigation */}
        <SidebarNav />

        {/* Main Centered Glass Panel */}
        <div className="min-w-0 flex-1">
          <GlassPanel className="p-5 sm:p-8 md:p-10 lg:p-11">
            {/* Compact Top Utility Header inside Glass Panel */}
            <header className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-white/20 pb-4">
              <Link
                to="/"
                className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-wider text-[var(--text-primary)] uppercase transition-opacity hover:opacity-85"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-xl border border-white/40 bg-gradient-to-br from-[#76BFFF] to-[#318CE7] font-display text-[11px] font-bold text-white shadow-sm">
                  AZ
                </span>
                <span className="hidden sm:inline">Alzahra Dwi Febriyan</span>
                <span className="sm:hidden">Alzahra.dev</span>
              </Link>

              <div className="flex items-center gap-2.5">
                <ThemeSwitcher />
              </div>
            </header>

            {/* Active Route Content */}
            <main>{children}</main>
          </GlassPanel>
        </div>
      </div>
    </div>
  )
}
