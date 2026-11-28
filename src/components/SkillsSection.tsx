import { useState } from 'react';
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

const CATEGORY_FILTERS: { id: SkillCategory; label: string }[] = [
  { id: 'all', label: 'All Capabilities' },
  { id: 'languages', label: 'Core Languages' },
  { id: 'web', label: 'Web Engineering' },
  { id: 'tooling', label: 'Version Control' },
];

function renderSkillIcon(iconKey: SkillItem['iconKey']) {
  const iconClass = 'h-5 w-5 text-emerald-400';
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

  const visibleSkills =
    selectedCategory === 'all'
      ? SKILLS
      : SKILLS.filter((skill) => skill.category === selectedCategory);

  return (
    <section id="skills" className="no-print border-b border-white/10 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-wider text-emerald-400">
              02. Technical Stack
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
              Languages, web technologies, and tooling
            </h2>
          </div>

          {/* Interactive Segmented Filter Control */}
          <div
            role="group"
            aria-label="Filter skills by category"
            className="inline-flex flex-wrap items-center gap-1 rounded-lg border border-white/10 bg-[#11141b] p-1"
          >
            {CATEGORY_FILTERS.map((filter) => {
              const isActive = selectedCategory === filter.id;
              return (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setSelectedCategory(filter.id)}
                  aria-pressed={isActive}
                  className={`min-h-[36px] rounded-md px-3.5 py-1.5 text-xs font-medium transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-emerald-500 text-zinc-950'
                      : 'text-zinc-400 hover:text-zinc-100'
                  }`}
                >
                  {filter.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {visibleSkills.map((skill) => (
            <article
              key={skill.id}
              className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#11141b] p-6 transition-colors duration-150 hover:border-emerald-500/45"
            >
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-[#090b0e]">
                    {renderSkillIcon(skill.iconKey)}
                  </span>
                  <span className="text-xs font-medium text-zinc-500">
                    {skill.categoryLabel}
                  </span>
                </div>

                <h3 className="mt-5 font-display text-lg font-semibold text-zinc-100">
                  {skill.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {skill.focus}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
