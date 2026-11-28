import { useEffect, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { X } from 'lucide-react';
import { FEATURED_PROJECT } from '../data/portfolio';

interface ProjectModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type ModalTab = 'overview' | 'workflow' | 'architecture';

export default function ProjectModal({ isOpen, onClose }: ProjectModalProps) {
  const [activeTab, setActiveTab] = useState<ModalTab>('overview');
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') onClose();
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="project-modal-title"
          initial={shouldReduceMotion ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={shouldReduceMotion ? undefined : { opacity: 0 }}
          transition={{ duration: 0.16 }}
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-[#02141e]/85 p-4 backdrop-blur-sm sm:p-6"
        >
          <motion.div
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? undefined : { opacity: 0, scale: 0.98, y: 6 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="relative flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-white/16 bg-[#041e2b] shadow-[0_24px_60px_rgba(2,14,22,0.75),inset_0_1px_0_rgba(255,255,255,0.1)]"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-4 border-b border-white/12 px-6 py-5 sm:px-8">
              <div>
                <p className="font-mono text-xs text-[#d8eb52]">
                  {FEATURED_PROJECT.context} · {FEATURED_PROJECT.status}
                </p>
                <h2
                  id="project-modal-title"
                  className="mt-1 font-display text-2xl font-bold text-[#eaff35]"
                >
                  {FEATURED_PROJECT.title} — {FEATURED_PROJECT.subtitle}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close case study modal"
                className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#eaff35]/30 text-[#eaff35] transition-colors hover:border-[#eaff35] hover:text-[#f7ff9e] cursor-pointer"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Sub-navigation Tabs */}
            <div className="flex items-center gap-2 border-b border-white/12 bg-[#031721] px-6 py-2.5 sm:px-8">
              {(
                [
                  { id: 'overview', label: 'Problem & Solution' },
                  { id: 'workflow', label: 'Procurement Workflow' },
                  { id: 'architecture', label: 'Technical Architecture' },
                ] as const
              ).map((tab) => {
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`relative min-h-[36px] rounded-md px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      isSelected ? 'text-[#031721]' : 'text-[#dce968] hover:text-[#eaff35]'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="modalTabIndicator"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-md bg-[#eaff35] shadow-[0_0_14px_rgba(234,255,53,0.4)]"
                      />
                    )}
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Scrollable Body */}
            <div className="overflow-y-auto px-6 py-6 sm:px-8">
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#cfe04a]">
                      Problem Statement
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#f3fd8e] sm:text-base">
                      {FEATURED_PROJECT.problemStatement}
                    </p>
                  </div>

                  <div className="border-t border-white/12 pt-5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#cfe04a]">
                      Engineered Solution
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#f3fd8e] sm:text-base">
                      {FEATURED_PROJECT.solutionOverview}
                    </p>
                  </div>

                  <div className="border-t border-white/12 pt-5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#cfe04a]">
                      Core Capabilities
                    </h3>
                    <ul className="mt-3 space-y-2.5">
                      {FEATURED_PROJECT.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2.5 text-sm text-[#edf977]">
                          <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#eaff35]" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}

              {activeTab === 'workflow' && (
                <div className="space-y-4">
                  {FEATURED_PROJECT.workflow.map((stage) => (
                    <div
                      key={stage.step}
                      className="rounded-lg border border-white/12 bg-[#031721] p-4"
                    >
                      <div className="flex items-center justify-between gap-2 text-xs">
                        <span className="font-mono font-medium text-[#eaff35] tabular-nums">
                          Step {stage.step}
                        </span>
                        <span className="text-[#dce968]">{stage.actor}</span>
                      </div>
                      <h3 className="mt-1.5 font-display text-base font-semibold text-[#eaff35]">
                        {stage.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#edf977]">
                        {stage.detail}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {activeTab === 'architecture' && (
                <div className="space-y-6">
                  <div>
                    <h3 className="text-xs font-semibold tracking-wide text-[#cfe04a]">
                      Technology Stack
                    </h3>
                    <p className="mt-2 font-mono text-sm text-[#eaff35]">
                      {FEATURED_PROJECT.stack.join(' · ')}
                    </p>
                  </div>

                  <div className="border-t border-white/12 pt-5">
                    <h3 className="text-xs font-semibold tracking-wide text-[#cfe04a]">
                      Implementation Decisions
                    </h3>
                    <ul className="mt-3 space-y-3">
                      {FEATURED_PROJECT.architectureNotes.map((note) => (
                        <li key={note} className="flex items-start gap-2.5 text-sm leading-relaxed text-[#edf977]">
                          <span aria-hidden="true" className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#eaff35]" />
                          <span>{note}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-white/12 bg-[#031721] px-6 py-4 sm:px-8">
              <span className="text-xs text-[#dce968]">
                Press ESC to close
              </span>
              <button
                type="button"
                onClick={onClose}
                className="min-h-[40px] rounded-md border border-[#eaff35]/40 bg-[#041e2b] px-4 py-2 text-xs font-medium text-[#eaff35] transition-colors hover:border-[#eaff35] hover:text-[#f7ff9e] cursor-pointer"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
