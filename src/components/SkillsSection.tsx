import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import {
  Code2,
  Coffee,
  Cpu,
  FolderGit2,
  GitBranch,
  LayoutGrid,
  Palette,
  Terminal,
} from 'lucide-react';
import { SKILLS, type SkillCategory, type SkillItem } from '../data/portfolio';
import ScrollReveal from './ScrollReveal';
import TiltSurface from './TiltSurface';

const CATEGORY_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'languages', label: 'Core Languages' },
  { id: 'web', label: 'Web Engineering' },
  { id: 'tooling', label: 'Version Control' },
];

function renderSkillIcon(iconKey: SkillItem['iconKey']) {
  const iconClass =
    'h-5 w-5 text-[#eaff35] transition-all duration-200 group-hover:scale-110 group-hover:drop-shadow-[0_0_10px_rgba(234,255,53,0.6)]';
  switch (iconKey) {
    case 'coffee':
      return <Coffee className={iconClass} aria-hidden="true" />;
    case 'cpu':
      return <Cpu className={iconClass} aria-hidden="true" />;
    case 'terminal':
      return <Terminal className={iconClass} aria-hidden="true" />;
    case 'code':
      return <Code2 className={iconClass} aria-hidden="true" />;
    case 'layout':
      return <LayoutGrid className={iconClass} aria-hidden="true" />;
    case 'palette':
      return <Palette className={iconClass} aria-hidden="true" />;
    case 'git-branch':
      return <GitBranch className={iconClass} aria-hidden="true" />;
    case 'folder-git':
      return <FolderGit2 className={iconClass} aria-hidden="true" />;
  }
}

export default function SkillsSection() {
  const [selectedCategory, setSelectedCategory] = useState<SkillCategory>('all');
  const [selectedSkillId, setSelectedSkillId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const visibleSkills =
    selectedCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section
      id="skills"
      className="no-print section-horizon-line bg-[#052636]/55 py-20 backdrop-blur-[2px] lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div className="max-w-xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[#d8eb52]">
                02. Technical Stack
              </p>
              <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#eaff35] sm:text-4xl">
                Languages, web technologies, and tooling
              </h2>
            </div>

            {/* Interactive Segmented Filter Control with Luminous Indicator */}
            <div
              role="group"
              aria-label="Filter skills by category"
              className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/14 bg-[#041e2b]/90 p-1"
            >
              {CATEGORY_FILTERS.map((filter) => {
                const isActive = selectedCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    onClick={() => setSelectedCategory(filter.id)}
                    aria-pressed={isActive}
                    className={`relative min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive ? 'text-[#031721]' : 'text-[#dce968] hover:text-[#eaff35]'
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="skillFilterIndicator"
                        transition={
                          shouldReduceMotion
                            ? { duration: 0 }
                            : { type: 'spring', stiffness: 380, damping: 32 }
                        }
                        className="absolute inset-0 rounded-md bg-[#eaff35] shadow-[0_0_16px_rgba(234,255,53,0.45)]"
                      />
                    )}
                    <span className="relative z-10">{filter.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill, idx) => {
            const isHighlighted = selectedSkillId === skill.id;
            return (
              <ScrollReveal key={skill.id} delay={idx * 0.04} yOffset={16}>
                <TiltSurface
                  maxTilt={7}
                  glareOpacity={0.2}
                  className={`group rounded-xl border bg-[#041e2b]/92 shadow-[0_14px_34px_rgba(2,14,22,0.45)] transition-all duration-200 ${
                    isHighlighted
                      ? 'border-[#eaff35] shadow-[0_0_28px_rgba(234,255,53,0.28)]'
                      : 'border-white/14'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() =>
                      setSelectedSkillId((prev) => (prev === skill.id ? null : skill.id))
                    }
                    aria-pressed={isHighlighted}
                    className="flex h-full w-full flex-col justify-between p-6 text-left cursor-pointer"
                  >
                    <div>
                      <div className="flex items-center justify-between">
                        <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/14 bg-[#031721] transition-all duration-200 group-hover:border-[#eaff35]/60 group-hover:shadow-[0_0_16px_rgba(234,255,53,0.25)]">
                          {renderSkillIcon(skill.iconKey)}
                        </span>
                        <span className="text-xs font-medium text-[#cfe04a] transition-colors group-hover:text-[#eaff35]">
                          {skill.categoryLabel}
                        </span>
                      </div>

                      <h3 className="mt-5 font-display text-lg font-semibold text-[#eaff35] transition-all group-hover:text-[#f7ff9e] group-hover:drop-shadow-[0_0_8px_rgba(234,255,53,0.3)]">
                        {skill.name}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#edf977]">
                        {skill.focus}
                      </p>
                    </div>
                  </button>
                </TiltSurface>
              </ScrollReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
