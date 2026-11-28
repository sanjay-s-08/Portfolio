import { useState } from 'react';
import { ArrowRight, ArrowUpRight, FileText } from 'lucide-react';
import { FEATURED_PROJECT, HERO_HIGHLIGHTS, PROFILE } from '../data/portfolio';

interface HeroProps {
  onOpenResume: () => void;
  onOpenProjectModal: () => void;
}

type PreviewTab = 'profile' | 'architecture' | 'credential';

export default function Hero({ onOpenResume, onOpenProjectModal }: HeroProps) {
  const [activeTab, setActiveTab] = useState<PreviewTab>('profile');

  return (
    <section
      id="home"
      className="no-print relative border-b border-white/10 bg-architectural-grid"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-500/[0.04] via-transparent to-[#090b0e]"
      />

      <div className="relative mx-auto max-w-6xl px-6 pt-16 pb-14 lg:px-8 lg:pt-24 lg:pb-20">
        {/* Split-Screen Hero */}
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Column: Typographic Hierarchy */}
          <div className="flex flex-col justify-center lg:col-span-7">
            <p className="text-sm font-medium text-emerald-400">
              {PROFILE.degree}
              <span aria-hidden="true" className="mx-2 text-zinc-600">
                ·
              </span>
              <span className="text-zinc-400">{PROFILE.location}</span>
            </p>

            <h1 className="mt-4 font-display text-4xl font-bold tracking-tight text-zinc-50 sm:text-5xl lg:text-6xl lg:leading-[1.08]">
              {PROFILE.headline}
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-relaxed text-zinc-400 sm:text-lg">
              {PROFILE.summary}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md bg-emerald-500 px-6 py-3 text-sm font-semibold text-zinc-950 transition-colors duration-150 hover:bg-emerald-400 whitespace-nowrap shrink-0"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-[#11141b] px-6 py-3 text-sm font-semibold text-zinc-100 transition-colors duration-150 hover:border-emerald-400/60 hover:text-emerald-300 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <FileText className="h-4 w-4" />
                Resume Preview
              </button>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-6 text-sm font-medium text-zinc-400">
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-emerald-400"
              >
                GitHub
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden="true" className="text-zinc-700">
                /
              </span>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 transition-colors hover:text-emerald-400"
              >
                LinkedIn
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <span aria-hidden="true" className="text-zinc-700">
                /
              </span>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1 transition-colors hover:text-emerald-400"
              >
                {PROFILE.email}
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Engineering Dossier Card (Matching Height) */}
          <div className="flex flex-col lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-xl border border-white/10 bg-[#11141b] p-6 sm:p-7">
              <div>
                <div className="flex items-center justify-between gap-4 border-b border-white/10 pb-4">
                  <div>
                    <p className="font-mono text-xs text-zinc-400">Developer Dossier</p>
                    <h2 className="mt-0.5 font-display text-lg font-semibold text-zinc-100">
                      {PROFILE.name}
                    </h2>
                  </div>

                  {/* Interactive Tab Switcher */}
                  <div
                    role="tablist"
                    aria-label="Developer dossier views"
                    className="inline-flex rounded-md border border-white/10 bg-[#090b0e] p-1"
                  >
                    {(
                      [
                        { id: 'profile', label: 'Profile' },
                        { id: 'architecture', label: 'AgriSync' },
                        { id: 'credential', label: 'NPTEL' },
                      ] as const
                    ).map((tab) => (
                      <button
                        key={tab.id}
                        type="button"
                        role="tab"
                        aria-selected={activeTab === tab.id}
                        onClick={() => setActiveTab(tab.id)}
                        className={`rounded px-2.5 py-1 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          activeTab === tab.id
                            ? 'bg-emerald-500 text-zinc-950'
                            : 'text-zinc-400 hover:text-zinc-100'
                        }`}
                      >
                        {tab.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Tab Content */}
                <div className="mt-6">
                  {activeTab === 'profile' && (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-medium text-zinc-400">Institution</p>
                        <p className="mt-1 text-sm font-medium text-zinc-100">
                          {PROFILE.education.institution}
                        </p>
                      </div>
                      <div className="border-t border-white/10 pt-4">
                        <p className="text-xs font-medium text-zinc-400">Primary Stack</p>
                        <p className="mt-1 font-mono text-sm text-zinc-200">
                          Java · C · Python · JavaScript · HTML5 · CSS3
                        </p>
                      </div>
                      <div className="border-t border-white/10 pt-4">
                        <p className="text-xs font-medium text-zinc-400">Current Direction</p>
                        <p className="mt-1 text-sm leading-relaxed text-zinc-300">
                          Developing practical web platforms and strengthening algorithmic foundations in computer science and data science.
                        </p>
                      </div>
                    </div>
                  )}

                  {activeTab === 'architecture' && (
                    <div className="space-y-4">
                      <div className="flex items-baseline justify-between gap-2">
                        <p className="text-sm font-semibold text-zinc-100">
                          {FEATURED_PROJECT.title} · {FEATURED_PROJECT.subtitle}
                        </p>
                        <span className="font-mono text-xs text-emerald-400 tabular-nums">
                          SIH Project
                        </span>
                      </div>
                      <p className="text-sm leading-relaxed text-zinc-400">
                        {FEATURED_PROJECT.summary}
                      </p>
                      <div className="space-y-2 border-t border-white/10 pt-4">
                        {FEATURED_PROJECT.workflow.map((item) => (
                          <div key={item.step} className="flex items-baseline gap-3 text-sm">
                            <span className="font-mono text-xs text-emerald-400 tabular-nums">
                              {item.step}
                            </span>
                            <span className="text-zinc-200">{item.title}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'credential' && (
                    <div className="space-y-4">
                      <div>
                        <p className="text-xs font-medium text-emerald-400">
                          NPTEL — IIT Madras
                        </p>
                        <p className="mt-1 text-base font-semibold text-zinc-100">
                          Python for Data Science
                        </p>
                      </div>
                      <div className="grid grid-cols-2 gap-4 border-t border-white/10 pt-4">
                        <div>
                          <p className="text-xs text-zinc-400">Final Score</p>
                          <p className="mt-1 font-mono text-xl font-semibold text-zinc-100 tabular-nums">
                            75%
                          </p>
                        </div>
                        <div>
                          <p className="text-xs text-zinc-400">Distinction</p>
                          <p className="mt-1 text-sm font-semibold text-emerald-400">
                            Elite + Silver Medal
                          </p>
                        </div>
                      </div>
                      <p className="border-t border-white/10 pt-4 text-sm leading-relaxed text-zinc-400">
                        Verified academic certification demonstrating applied Python programming and data manipulation proficiency.
                      </p>
                    </div>
                  )}
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between border-t border-white/10 pt-4 text-xs">
                <span className="text-zinc-400">
                  {activeTab === 'architecture'
                    ? 'HTML5 · CSS3 · JavaScript'
                    : 'Chennai, Tamil Nadu, India'}
                </span>
                <button
                  type="button"
                  onClick={onOpenProjectModal}
                  className="inline-flex items-center gap-1 font-medium text-emerald-400 transition-colors hover:text-emerald-300 cursor-pointer"
                >
                  Inspect Case Study
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Full-Width Key Highlights Strip Below Split */}
        <div className="mt-14 grid grid-cols-2 gap-6 border-t border-white/10 pt-8 lg:grid-cols-4">
          {HERO_HIGHLIGHTS.map((item) => (
            <div key={item.label} className="space-y-1">
              <p className="font-mono text-lg font-semibold text-zinc-100 tabular-nums sm:text-xl">
                {item.value}
              </p>
              <p className="text-sm text-zinc-400">{item.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
