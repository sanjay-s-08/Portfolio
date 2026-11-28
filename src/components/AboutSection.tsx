import { GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

export default function AboutSection() {
  return (
    <section id="about" className="no-print border-b border-white/10 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-emerald-400">
            01. Background &amp; Academic Foundation
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Engineering with clarity and purpose
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Background Narrative */}
          <div className="rounded-xl border border-white/10 bg-[#11141b] p-7 lg:col-span-7">
            <h3 className="font-display text-lg font-semibold text-zinc-100">
              Software Development &amp; Data Science Focus
            </h3>
            <p className="mt-4 text-base leading-relaxed text-zinc-300">
              {PROFILE.aboutBio}
            </p>

            <div className="mt-8 border-t border-white/10 pt-6">
              <p className="text-xs font-medium text-zinc-400">Core Academic Focus</p>
              <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {PROFILE.education.focusAreas.map((area) => (
                  <li key={area} className="flex items-start gap-2.5 text-sm text-zinc-300">
                    <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-emerald-400" />
                    <span>{area}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Education Card */}
          <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#11141b] p-7 lg:col-span-5">
            <div>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs font-medium text-emerald-400 tabular-nums">
                  {PROFILE.education.period}
                </span>
                <GraduationCap className="h-5 w-5 text-zinc-400" aria-hidden="true" />
              </div>

              <h3 className="mt-4 font-display text-xl font-semibold text-zinc-100">
                {PROFILE.education.degree}
              </h3>

              <p className="mt-3 text-base font-medium text-zinc-200">
                {PROFILE.education.institution}
              </p>

              <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-zinc-400">
                <MapPin className="h-4 w-4 text-zinc-500" aria-hidden="true" />
                {PROFILE.education.location}
              </p>
            </div>

            <div className="mt-8 border-t border-white/10 pt-5 text-sm text-zinc-400">
              Building production-ready engineering habits across systems languages, modern web interfaces, and collaborative Git workflows.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
