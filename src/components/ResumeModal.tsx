import { useEffect, useState } from 'react';
import { Check, Copy, Printer, X } from 'lucide-react';
import { CERTIFICATIONS, FEATURED_PROJECT, PROFILE, SKILLS } from '../data/portfolio';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function ResumeModal({ isOpen, onClose }: ResumeModalProps) {
  const [copiedText, setCopiedText] = useState(false);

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

  if (!isOpen) return null;

  const handleCopyPlainText = async () => {
    const text = [
      `${PROFILE.name} — ${PROFILE.role}`,
      `${PROFILE.location} | ${PROFILE.email}`,
      `GitHub: ${PROFILE.githubUrl} | LinkedIn: ${PROFILE.linkedinUrl}`,
      '',
      'EDUCATION',
      `${PROFILE.education.degree} (${PROFILE.education.period})`,
      `${PROFILE.education.institution}, ${PROFILE.education.location}`,
      '',
      'TECHNICAL SKILLS',
      SKILLS.map((s) => `${s.name} (${s.categoryLabel})`).join(' · '),
      '',
      'PROJECTS',
      `${FEATURED_PROJECT.title} — ${FEATURED_PROJECT.subtitle} (${FEATURED_PROJECT.context})`,
      ...FEATURED_PROJECT.features.map((f) => `- ${f}`),
      `Stack: ${FEATURED_PROJECT.stack.join(', ')}`,
      '',
      'CERTIFICATIONS',
      ...CERTIFICATIONS.map(
        (c) => `${c.title} — ${c.issuer} (${c.score}, ${c.recognition})`
      ),
    ].join('\n');

    try {
      await navigator.clipboard.writeText(text);
      setCopiedText(true);
      setTimeout(() => setCopiedText(false), 2000);
    } catch {
      // Ignore clipboard permission errors cleanly
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="resume-modal-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#02141e]/85 p-4 backdrop-blur-sm sm:p-6"
    >
      <div className="print-only-resume relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-xl border border-white/16 bg-[#041e2b] shadow-[0_24px_60px_rgba(2,14,22,0.75)]">
        {/* Toolbar */}
        <div className="no-print flex flex-wrap items-center justify-between gap-3 border-b border-white/12 bg-[#031721] px-6 py-4 sm:px-8">
          <h2 id="resume-modal-title" className="font-display text-lg font-semibold text-[#eaff35]">
            Curriculum Vitae — {PROFILE.name}
          </h2>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleCopyPlainText}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md border border-[#eaff35]/40 bg-[#041e2b] px-3.5 py-2 text-xs font-medium text-[#eaff35] transition-colors hover:border-[#eaff35] hover:text-[#f7ff9e] cursor-pointer"
            >
              {copiedText ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#eaff35]" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" />
                  Copy Text
                </>
              )}
            </button>

            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex min-h-[40px] items-center gap-1.5 rounded-md bg-[#eaff35] px-3.5 py-2 text-xs font-semibold text-[#031721] shadow-[0_0_16px_rgba(234,255,53,0.3)] transition-colors hover:bg-[#f4ff7a] cursor-pointer"
            >
              <Printer className="h-3.5 w-3.5" />
              Print / Save PDF
            </button>

            <button
              type="button"
              onClick={onClose}
              aria-label="Close resume preview"
              className="inline-flex min-h-[40px] min-w-[40px] items-center justify-center rounded-md border border-[#eaff35]/30 text-[#eaff35] transition-colors hover:border-[#eaff35] hover:text-[#f7ff9e] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* ATS-Clean Resume Sheet */}
        <div className="overflow-y-auto px-6 py-7 sm:px-10 sm:py-8">
          <header className="border-b border-white/15 pb-5">
            <h3 className="font-display text-2xl font-bold text-[#eaff35]">
              {PROFILE.name}
            </h3>
            <p className="mt-1 text-sm font-medium text-[#d8eb52]">
              {PROFILE.degree} · {PROFILE.role}
            </p>
            <p className="mt-2 text-xs text-[#edf977]">
              {PROFILE.location}
              <span aria-hidden="true" className="mx-2">·</span>
              {PROFILE.email}
              <span aria-hidden="true" className="mx-2">·</span>
              github.com/sanjay-s-08
              <span aria-hidden="true" className="mx-2">·</span>
              linkedin.com/in/sanjay-s-49b082380
            </p>
          </header>

          <div className="mt-6 space-y-6 text-sm">
            <section>
              <h4 className="font-mono text-xs font-semibold tracking-wider text-[#cfe04a]">
                SUMMARY
              </h4>
              <p className="mt-2 leading-relaxed text-[#f3fd8e]">
                {PROFILE.aboutBio}
              </p>
            </section>

            <section className="border-t border-white/12 pt-5">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-[#cfe04a]">
                EDUCATION
              </h4>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-[#eaff35]">
                  {PROFILE.education.degree}
                </p>
                <span className="font-mono text-xs text-[#dce968] tabular-nums">
                  {PROFILE.education.period}
                </span>
              </div>
              <p className="mt-0.5 text-[#edf977]">
                {PROFILE.education.institution} — {PROFILE.education.location}
              </p>
            </section>

            <section className="border-t border-white/12 pt-5">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-[#cfe04a]">
                TECHNICAL SKILLS
              </h4>
              <p className="mt-2 leading-relaxed text-[#f3fd8e]">
                {SKILLS.map((skill) => skill.name).join(' · ')}
              </p>
            </section>

            <section className="border-t border-white/12 pt-5">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-[#cfe04a]">
                FEATURED PROJECT
              </h4>
              <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
                <p className="font-semibold text-[#eaff35]">
                  {FEATURED_PROJECT.title} — {FEATURED_PROJECT.subtitle}
                </p>
                <span className="font-mono text-xs text-[#dce968]">
                  {FEATURED_PROJECT.stack.join(' · ')}
                </span>
              </div>
              <p className="mt-1.5 text-[#edf977]">{FEATURED_PROJECT.summary}</p>
              <ul className="mt-2.5 list-disc space-y-1 pl-5 text-[#edf977]">
                {FEATURED_PROJECT.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>

            <section className="border-t border-white/12 pt-5">
              <h4 className="font-mono text-xs font-semibold tracking-wider text-[#cfe04a]">
                CERTIFICATIONS
              </h4>
              {CERTIFICATIONS.map((cert) => (
                <div key={cert.id} className="mt-2">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <p className="font-semibold text-[#eaff35]">
                      {cert.title} — {cert.issuer}
                    </p>
                    <span className="font-mono text-xs text-[#f3fd8e] tabular-nums">
                      {cert.score} · {cert.recognition}
                    </span>
                  </div>
                  <p className="mt-1 text-[#edf977]">{cert.description}</p>
                </div>
              ))}
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
