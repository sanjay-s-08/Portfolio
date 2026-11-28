import { useState } from 'react';
import {
  AnimatePresence,
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import { ArrowDown, ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { FEATURED_PROJECT, HERO_HIGHLIGHTS, PROFILE } from '../data/portfolio';
import TiltSurface from './TiltSurface';

interface HeroProps {
  onOpenResume: () => void;
  onOpenProjectModal: () => void;
}

type PreviewTab = 'profile' | 'architecture' | 'credential';

export default function Hero({ onOpenResume, onOpenProjectModal }: HeroProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('profile');
  const shouldReduceMotion = useReducedMotion();
  const { scrollY } = useScroll();
  const scrollHintOpacity = useTransform(scrollY, [0, 180], [1, 0]);

  return (
    <section
      id="home"
      className="no-print section-horizon-line relative"
    >
      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-12 lg:px-8 lg:pt-24 lg:pb-16">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="text-sm font-medium text-[#eaff35]"
            >
              {PROFILE.degree}
              <span aria-hidden="true" className="mx-2 text-[#eaff35]/45">
                ·
              </span>
              <span className="text-[#dce968]">{PROFILE.location}</span>
            </motion.p>

            <motion.h1
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="mt-4 font-display text-4xl font-bold tracking-tight text-[#eaff35] drop-shadow-[0_0_24px_rgba(234,255,53,0.14)] sm:text-5xl lg:text-6xl lg:leading-[1.08]"
            >
              {PROFILE.headline}
            </motion.h1>

            <motion.p
              initial={shouldReduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.12, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-2xl text-base leading-relaxed text-[#f0fc79] sm:text-lg"
            >
              {PROFILE.summary}
            </motion.p>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="mt-8 flex flex-wrap items-center gap-4"
            >
              <a
                href="#projects"
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#eaff35] px-6 py-3 text-sm font-semibold text-[#031721] shadow-[0_0_20px_rgba(234,255,53,0.28)] transition-all duration-150 hover:bg-[#f4ff7a] hover:shadow-[0_0_32px_rgba(234,255,53,0.5)] active:scale-[0.98] whitespace-nowrap shrink-0"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="group inline-flex min-h-[44px] items-center gap-2 rounded-md border border-[#eaff35]/40 bg-[#041e2b]/85 px-6 py-3 text-sm font-semibold text-[#eaff35] backdrop-blur-sm transition-all duration-150 hover:border-[#eaff35] hover:bg-[#062a3b] hover:text-[#f7ff9e] hover:shadow-[0_0_22px_rgba(234,255,53,0.22)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="h-4 w-4 transition-transform duration-150 group-hover:-translate-y-0.5" />
                Resume Preview
              </button>
            </motion.div>

            <motion.div
              initial={shouldReduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.24 }}
              className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-[#e0ef5d]"
            >
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 transition-all hover:text-[#f7ff9e] hover:drop-shadow-[0_0_8px_rgba(234,255,53,0.35)]"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <span aria-hidden="true" className="text-[#eaff35]/35">
                /
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex items-center gap-1 transition-all hover:text-[#f7ff9e] hover:drop-shadow-[0_0_8px_rgba(234,255,53,0.35)]"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
              <span aria-hidden="true" className="text-[#eaff35]/35">
                /
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="group inline-flex items-center gap-1 transition-all hover:text-[#f7ff9e] hover:drop-shadow-[0_0_8px_rgba(234,255,53,0.35)]"
              >
                {PROFILE.email}
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </motion.div>
          </div>

          {/* Right Column: Interactive 3D Engineering Dossier Card */}
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col lg:col-span-5"
          >
            <TiltSurface
              maxTilt={5}
              glareOpacity={0.18}
              className="rounded-xl border border-white/14 bg-[#041e2b]/90 shadow-[0_20px_50px_rgba(2,14,22,0.55)] backdrop-blur-md transition-colors duration-200"
            >
              <div className="flex h-full flex-col justify-between p-6 sm:p-7">
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-white/12 pb-4">
                    <div>
                      <p className="font-mono text-xs text-[#d1e34f]">Developer Dossier</p>
                      <h2 className="mt-0.5 font-display text-lg font-semibold text-[#eaff35]">
                        {PROFILE.name}
                      </h2>
                    </div>

                    {/* Interactive Tab Switcher with Illuminated Indicator */}
                    <div
                      role="tablist"
                      aria-label="Developer dossier views"
                      className="inline-flex rounded-md border border-white/12 bg-[#031721] p-1"
                    >
                      {(
                        [
                          { id: 'profile', label: 'Profile' },
                          { id: 'architecture', label: 'AgriSync' },
                          { id: 'credential', label: 'NPTEL' },
                        ] as const
                      ).map((tab) => {
                        const isSelected = activeTab === tab.id;
                        return (
                          <button
                            key={tab.id}
                            type="button"
                            role="tab"
                            aria-selected={isSelected}
                            onClick={() => setActiveTab(tab.id)}
                            className={`relative rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                              isSelected
                                ? 'text-[#031721]'
                                : 'text-[#dce968] hover:text-[#eaff35]'
                            }`}
                          >
                            {isSelected && (
                              <motion.span
                                layoutId="dossierTabIndicator"
                                transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                                className="absolute inset-0 rounded bg-[#eaff35] shadow-[0_0_14px_rgba(234,255,53,0.45)]"
                              />
                            )}
                            <span className="relative z-10">{tab.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Animated Tab Content */}
                  <div className="mt-6 min-h-[210px]">
                    <AnimatePresence mode="wait">
                      {activeTab === 'profile' && (
                        <motion.div
                          key="profile"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="space-y-4"
                        >
                          <div>
                            <p className="text-xs font-medium text-[#cfe04a]">Institution</p>
                            <p className="mt-1 text-sm font-medium text-[#eaff35]">
                              {PROFILE.education.institution}
                            </p>
                          </div>
                          <div className="border-t border-white/12 pt-4">
                            <p className="text-xs font-medium text-[#cfe04a]">Primary Stack</p>
                            <p className="mt-1 font-mono text-sm text-[#f3fd8e]">
                              Java · C · Python · JavaScript · HTML5 · CSS3
                            </p>
                          </div>
                          <div className="border-t border-white/12 pt-4">
                            <p className="text-xs font-medium text-[#cfe04a]">Current Direction</p>
                            <p className="mt-1 text-sm leading-relaxed text-[#edf977]">
                              Developing practical web platforms and strengthening algorithmic foundations in computer science and data science.
                            </p>
                          </div>
                        </motion.div>
                      )}

                      {activeTab === 'architecture' && (
                        <motion.div
                          key="architecture"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="space-y-4"
                        >
                          <div className="flex items-baseline justify-between gap-2">
                            <p className="text-sm font-semibold text-[#eaff35]">
                              {FEATURED_PROJECT.title} · {FEATURED_PROJECT.subtitle}
                            </p>
                            <span className="font-mono text-xs text-[#f6ff9c] tabular-nums">
                              SIH Project
                            </span>
                          </div>
                          <p className="text-sm leading-relaxed text-[#edf977]">
                            {FEATURED_PROJECT.summary}
                          </p>
                          <div className="space-y-2 border-t border-white/12 pt-4">
                            {FEATURED_PROJECT.workflow.map((item) => (
                              <div key={item.step} className="flex items-baseline gap-3 text-sm">
                                <span className="font-mono text-xs text-[#eaff35] tabular-nums">
                                  {item.step}
                                </span>
                                <span className="text-[#f3fd8e]">{item.title}</span>
                              </div>
                            ))}
                          </div>
                        </motion.div>
                      )}

                      {activeTab === 'credential' && (
                        <motion.div
                          key="credential"
                          initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                          transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                          className="space-y-4"
                        >
                          <div>
                            <p className="text-xs font-medium text-[#d8eb52]">
                              NPTEL — IIT Madras
                            </p>
                            <p className="mt-1 text-base font-semibold text-[#eaff35]">
                              Python for Data Science
                            </p>
                          </div>
                          <div className="grid grid-cols-2 gap-4 border-t border-white/12 pt-4">
                            <div>
                              <p className="text-xs text-[#cfe04a]">Final Score</p>
                              <p className="mt-1 font-mono text-xl font-semibold text-[#eaff35] tabular-nums">
                                75%
                              </p>
                            </div>
                            <div>
                              <p className="text-xs text-[#cfe04a]">Distinction</p>
                              <p className="mt-1 text-sm font-semibold text-[#f3fd8e]">
                                Elite + Silver Medal
                              </p>
                            </div>
                          </div>
                          <p className="border-t border-white/12 pt-4 text-sm leading-relaxed text-[#edf977]">
                            Verified academic certification demonstrating applied Python programming and data manipulation proficiency.
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-white/12 pt-4 text-xs">
                  <span className="text-[#d1e34f]">
                    {activeTab === 'architecture'
                      ? 'HTML5 · CSS3 · JavaScript'
                      : 'Chennai, Tamil Nadu, India'}
                  </span>
                  <button
                    type="button"
                    onClick={onOpenProjectModal}
                    className="group inline-flex items-center gap-1 font-medium text-[#eaff35] transition-all hover:text-[#f7ff9e] hover:drop-shadow-[0_0_8px_rgba(234,255,53,0.4)] cursor-pointer"
                  >
                    Inspect Case Study
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </TiltSurface>
          </motion.div>
        </div>

        {/* Full-Width Key Highlights Strip Below Split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/12 pt-8 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.22 + idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="space-y-1"
            >
              <p className="font-mono text-lg font-semibold text-[#eaff35] tabular-nums sm:text-xl">
                {item.value}
              </p>
              <p className="text-sm text-[#e0ef5d]">{item.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Interactive Illuminated Scroll Down Cue */}
        <motion.div
          style={shouldReduceMotion ? undefined : { opacity: scrollHintOpacity }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#about"
            aria-label="Scroll down to background section"
            className="group inline-flex min-h-[44px] items-center gap-2.5 rounded-md border border-[#eaff35]/35 bg-[#041e2b]/80 px-4 py-2 text-xs font-medium text-[#eaff35] backdrop-blur-sm transition-all duration-150 hover:border-[#eaff35] hover:text-[#f7ff9e] hover:shadow-[0_0_22px_rgba(234,255,53,0.25)]"
          >
            <span>Scroll to explore</span>
            <motion.span
              animate={shouldReduceMotion ? undefined : { y: [0, 4, 0] }}
              transition={{ duration: 1.6, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-flex"
            >
              <ArrowDown className="h-3.5 w-3.5 text-[#eaff35]" />
            </motion.span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
