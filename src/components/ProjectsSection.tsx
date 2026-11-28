import { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, ChevronLeft, ChevronRight, Layers } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolio';
import ScrollReveal from './ScrollReveal';
import TiltSurface from './TiltSurface';

interface ProjectsSectionProps {
  onOpenModal: () => void;
}

export default function ProjectsSection({ onOpenModal }: ProjectsSectionProps) {
  const [activeStepIndex, setActiveStepIndex] = useState(0);
  const shouldReduceMotion = useReducedMotion();
  const activeStep = FEATURED_PROJECT.workflow[activeStepIndex];
  const totalSteps = FEATURED_PROJECT.workflow.length;

  const handlePrev = () => {
    setActiveStepIndex((prev) => (prev - 1 + totalSteps) % totalSteps);
  };

  const handleNext = () => {
    setActiveStepIndex((prev) => (prev + 1) % totalSteps);
  };

  return (
    <section
      id="projects"
      className="no-print section-horizon-line bg-[#041f2d]/50 py-20 backdrop-blur-[2px] lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#d8eb52]">
              03. Featured Engineering
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#eaff35] sm:text-4xl">
              Selected work &amp; system design
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#edf977]">
              Practical software designed to remove coordination bottlenecks and streamline daily operations.
            </p>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={0.08} className="mt-12">
          <TiltSurface
            maxTilt={3}
            glareOpacity={0.14}
            className="overflow-hidden rounded-xl border border-white/14 bg-[#041e2b]/92 shadow-[0_20px_50px_rgba(2,14,22,0.55)] transition-colors duration-200"
          >
            <article className="grid grid-cols-1 items-stretch lg:grid-cols-12">
              {/* Left Interactive Architecture Blueprint */}
              <div className="flex flex-col justify-between border-b border-white/12 bg-[#031721]/92 p-7 lg:col-span-6 lg:border-r lg:border-b-0 lg:p-9">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="inline-flex items-center gap-2 font-mono text-xs text-[#eaff35]">
                      <Layers className="h-4 w-4" aria-hidden="true" />
                      System Workflow Preview
                    </span>
                    <span className="font-mono text-xs text-[#d8eb52] tabular-nums">
                      Step {activeStepIndex + 1} / {totalSteps}
                    </span>
                  </div>

                  {/* Interactive Step Selectors */}
                  <div
                    role="tablist"
                    aria-label="AgriSync procurement workflow stages"
                    className="mt-6 grid grid-cols-2 gap-2 sm:grid-cols-4"
                  >
                    {FEATURED_PROJECT.workflow.map((item, idx) => {
                      const isActive = idx === activeStepIndex;
                      return (
                        <button
                          key={item.step}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => setActiveStepIndex(idx)}
                          className={`relative rounded-lg border px-3 py-2.5 text-left transition-all duration-150 active:scale-[0.98] cursor-pointer ${
                            isActive
                              ? 'border-[#eaff35] bg-[#eaff35]/14 text-[#eaff35] shadow-[0_0_20px_rgba(234,255,53,0.24)]'
                              : 'border-white/12 bg-[#041e2b] text-[#dce968] hover:border-white/30 hover:text-[#eaff35]'
                          }`}
                        >
                          <span className="block font-mono text-xs text-[#eaff35] tabular-nums">
                            {item.step}
                          </span>
                          <span className="mt-1 block truncate text-xs font-medium">
                            {item.actor}
                          </span>
                        </button>
                      );
                    })}
                  </div>

                  {/* Animated Selected Stage Detail Card */}
                  <div className="mt-6 min-h-[146px] rounded-lg border border-white/12 bg-[#041e2b] p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activeStep.step}
                        initial={shouldReduceMotion ? false : { opacity: 0, y: 6 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <div className="flex items-center justify-between gap-3 text-xs text-[#d8eb52]">
                          <span className="font-mono text-[#eaff35] tabular-nums">
                            Stage {activeStep.step}
                          </span>
                          <span>{activeStep.actor}</span>
                        </div>
                        <h3 className="mt-2 font-display text-lg font-semibold text-[#eaff35]">
                          {activeStep.title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-[#f0fc79]">
                          {activeStep.detail}
                        </p>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </div>

                {/* Interactive Stage Navigation */}
                <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/12 pt-4">
                  <span className="text-xs text-[#dce968]">
                    Explore coordination sequence
                  </span>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={handlePrev}
                      aria-label="Previous workflow stage"
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md border border-white/14 bg-[#041e2b] text-[#eaff35] transition-all hover:border-[#eaff35] hover:text-[#f7ff9e] hover:shadow-[0_0_14px_rgba(234,255,53,0.22)] cursor-pointer"
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNext}
                      aria-label="Next workflow stage"
                      className="inline-flex min-h-[36px] min-w-[36px] items-center justify-center rounded-md border border-white/14 bg-[#041e2b] text-[#eaff35] transition-all hover:border-[#eaff35] hover:text-[#f7ff9e] hover:shadow-[0_0_14px_rgba(234,255,53,0.22)] cursor-pointer"
                    >
                      <ChevronRight className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              </div>

              {/* Right Project Overview */}
              <div className="flex flex-col justify-between p-7 lg:col-span-6 lg:p-9">
                <div>
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#d8eb52]">
                    <span className="text-[#eaff35]">{FEATURED_PROJECT.context}</span>
                    <span aria-hidden="true">·</span>
                    <span>{FEATURED_PROJECT.status}</span>
                  </div>

                  <h3 className="mt-3 font-display text-2xl font-bold tracking-tight text-[#eaff35] sm:text-3xl">
                    {FEATURED_PROJECT.title}
                  </h3>

                  <p className="mt-1 text-sm font-medium text-[#f3fd8e]">
                    {FEATURED_PROJECT.subtitle}
                  </p>

                  <p className="mt-4 text-base leading-relaxed text-[#edf977]">
                    {FEATURED_PROJECT.summary}
                  </p>

                  <ul className="mt-6 space-y-2.5">
                    {FEATURED_PROJECT.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-sm text-[#f4ff99]"
                      >
                        <CheckCircle2
                          className="mt-0.5 h-4 w-4 shrink-0 text-[#eaff35]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Unboxed Clean Tech Stack Metadata */}
                  <div className="mt-6 border-t border-white/12 pt-5">
                    <p className="text-xs text-[#cfe04a]">Implementation Stack</p>
                    <p className="mt-1.5 font-mono text-sm text-[#eaff35]">
                      {FEATURED_PROJECT.stack.join(' · ')}
                    </p>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap items-center gap-4">
                  <button
                    type="button"
                    onClick={onOpenModal}
                    className="group inline-flex min-h-[44px] items-center gap-2 rounded-md bg-[#eaff35] px-5 py-2.5 text-sm font-semibold text-[#031721] shadow-[0_0_20px_rgba(234,255,53,0.28)] transition-all duration-150 hover:bg-[#f4ff7a] hover:shadow-[0_0_32px_rgba(234,255,53,0.48)] active:scale-[0.98] whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    Read Case Study
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                </div>
              </div>
            </article>
          </TiltSurface>
        </ScrollReveal>
      </div>
    </section>
  );
}
