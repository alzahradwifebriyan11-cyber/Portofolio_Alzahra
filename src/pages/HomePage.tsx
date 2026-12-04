import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowRight, Download, MapPin } from 'lucide-react'
import { profileData } from '../data/profile'
import {
  heroStaggerContainer,
  heroTextReveal,
  pageTransition,
} from '../motion/variants'
import { MagneticButton } from '../components/MagneticButton'
import { SocialLinks } from '../components/SocialLinks'
import { ProfilePortrait } from '../components/ProfilePortrait'
import { CvModal, handleDownloadCv } from '../components/CvModal'

export function HomePage() {
  const [cvModalOpen, setCvModalOpen] = useState(false)

  return (
    <motion.div
      variants={pageTransition}
      initial="initial"
      animate="animate"
      exit="exit"
      className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-10"
    >
      {/* Left / Middle-Left Hero Content */}
      <motion.div
        variants={heroStaggerContainer}
        initial="hidden"
        animate="visible"
        className="order-2 flex flex-col items-start lg:order-1 lg:col-span-7"
      >
        {/* Greeting */}
        <motion.div
          variants={heroTextReveal}
          className="glass-pill mb-4 inline-flex items-center gap-2 rounded-full px-4 py-1.5 text-xs font-semibold tracking-wider text-[var(--accent-highlight)] uppercase"
        >
          <span className="h-2 w-2 rounded-full bg-[#76BFFF] shadow-[0_0_10px_#76BFFF]" />
          <span>{profileData.greeting}</span>
        </motion.div>

        {/* Name */}
        <motion.h1
          variants={heroTextReveal}
          className="font-display text-3xl leading-[1.08] font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl xl:text-[2.95rem]"
        >
          {profileData.name}
        </motion.h1>

        {/* Headline with light blue / white highlight */}
        <motion.h2
          variants={heroTextReveal}
          className="mt-3 font-display text-lg leading-snug font-semibold text-[var(--text-secondary)] sm:text-xl md:text-2xl"
        >
          <span>{profileData.headlinePrefix} </span>
          <span className="bg-gradient-to-r from-[#318CE7] via-[#76BFFF] to-[#174A86] bg-clip-text text-transparent dark:from-white dark:via-[#B9E4FF] dark:to-[#76BFFF]">
            {profileData.headlineHighlight}
          </span>
        </motion.h2>

        {/* Institution tag */}
        <motion.div
          variants={heroTextReveal}
          className="mt-3 inline-flex flex-wrap items-center gap-2 text-xs font-medium text-[var(--text-muted)]"
        >
          <MapPin className="h-3.5 w-3.5 text-[#76BFFF]" />
          <span>
            {profileData.studyProgram} • {profileData.institution}
          </span>
        </motion.div>

        {/* Description */}
        <motion.p
          variants={heroTextReveal}
          className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-muted)] sm:text-base"
        >
          {profileData.description}
        </motion.p>

        {/* Primary & Secondary Call to Action */}
        <motion.div
          variants={heroTextReveal}
          className="mt-7 flex flex-wrap items-center gap-3.5"
        >
          <MagneticButton to="/projects" variant="primary">
            <span>EXPLORE MY PORTFOLIO</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1.5" />
          </MagneticButton>

          <MagneticButton
            variant="secondary"
            onClick={() =>
              void handleDownloadCv(() => setCvModalOpen(true))
            }
          >
            <Download className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
            <span>DOWNLOAD CV</span>
          </MagneticButton>
        </motion.div>

        {/* Social Media Icons */}
        <motion.div
          variants={heroTextReveal}
          className="mt-7 flex flex-wrap items-center gap-4"
        >
          <span className="text-xs font-semibold tracking-wider text-[var(--text-muted)] uppercase">
            Connect
          </span>
          <div className="h-px w-6 bg-white/30" />
          <SocialLinks />
        </motion.div>
      </motion.div>

      {/* Right Profile Portrait */}
      <div className="order-1 lg:order-2 lg:col-span-5">
        <ProfilePortrait />
      </div>

      <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
    </motion.div>
  )
}
