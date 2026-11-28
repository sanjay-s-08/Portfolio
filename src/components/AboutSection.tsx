import { GraduationCap, MapPin } from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import ScrollReveal from './ScrollReveal';
import TiltSurface from './TiltSurface';

export default function AboutSection() {
  return (
    <section
      id="about"
      className="no-print section-horizon-line bg-[#041f2d]/50 py-20 backdrop-blur-[2px] lg:py-24"
    >
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <ScrollReveal>
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[#d8eb52]">
              01. Background &amp; Academic Foundation
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#eaff35] sm:text-4xl">
              Engineering with clarity and purpose
            </h2>
          </div>
        </ScrollReveal>

        <div className="mt-12 grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12">
          {/* Background Narrative */}
          <ScrollReveal delay={0.05} className="lg:col-span-7">
            <TiltSurface
              maxTilt={4}
              glareOpacity={0.16}
              className="rounded-xl border border-white/14 bg-[#041e2b]/90 p-7 shadow-[0_16px_40px_rgba(2,14,22,0.45)] transition-colors duration-200"
            >
              <h3 className="font-display text-lg font-semibold text-[#eaff35]">
                Software Development &amp; Data Science Focus
              </h3>
              <p className="mt-4 text-base leading-relaxed text-[#f0fc79]">
                {PROFILE.aboutBio}
              </p>

              <div className="mt-8 border-t border-white/12 pt-6">
                <p className="text-xs font-medium text-[#cfe04a]">Core Academic Focus</p>
                <ul className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {PROFILE.education.focusAreas.map((area) => (
                    <li key={area} className="flex items-start gap-2.5 text-sm text-[#f3fd8e]">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#eaff35] shadow-[0_0_8px_rgba(234,255,53,0.65)]"
                      />
                      <span>{area}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </TiltSurface>
          </ScrollReveal>

          {/* Education Card */}
          <ScrollReveal delay={0.12} className="lg:col-span-5">
            <TiltSurface
              maxTilt={5}
              glareOpacity={0.18}
              className="rounded-xl border border-white/14 bg-[#041e2b]/90 p-7 shadow-[0_16px_40px_rgba(2,14,22,0.45)] transition-colors duration-200"
            >
              <div className="flex h-full flex-col justify-between">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <span className="font-mono text-xs font-medium text-[#eaff35] tabular-nums">
                      {PROFILE.education.period}
                    </span>
                    <GraduationCap className="h-5 w-5 text-[#d8eb52]" aria-hidden="true" />
                  </div>

                  <h3 className="mt-4 font-display text-xl font-semibold text-[#eaff35]">
                    {PROFILE.education.degree}
                  </h3>

                  <p className="mt-3 text-base font-medium text-[#f3fd8e]">
                    {PROFILE.education.institution}
                  </p>

                  <p className="mt-2 inline-flex items-center gap-1.5 text-sm text-[#dce968]">
                    <MapPin className="h-4 w-4 text-[#eaff35]" aria-hidden="true" />
                    {PROFILE.education.location}
                  </p>
                </div>

                <div className="mt-8 border-t border-white/12 pt-5 text-sm text-[#edf977]">
                  Building production-ready engineering habits across systems languages, modern web interfaces, and collaborative Git workflows.
                </div>
              </div>
            </TiltSurface>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
