import { ArrowUpRight, Award } from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolio';

export default function CredentialsSection() {
  return (
    <section id="credentials" className="no-print border-b border-white/10 py-20 lg:py-24">
      <div className="mx-auto max-w-6xl px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-emerald-400">
            04. Verified Credentials
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-zinc-50 sm:text-4xl">
            Certifications &amp; academic distinctions
          </h2>
        </div>

        <div className="mt-10 space-y-6">
          {CERTIFICATIONS.map((cert) => (
            <article
              key={cert.id}
              className="flex flex-col justify-between gap-8 rounded-xl border border-white/10 bg-[#11141b] p-7 sm:p-8 lg:flex-row lg:items-center"
            >
              <div className="max-w-2xl">
                <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-zinc-400">
                  <span className="text-emerald-400">{cert.issuer}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">Score: {cert.score}</span>
                  <span aria-hidden="true">·</span>
                  <span>{cert.recognition}</span>
                </div>

                <h3 className="mt-3 font-display text-2xl font-semibold text-zinc-100">
                  {cert.title}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-zinc-400 sm:text-base">
                  {cert.description}
                </p>

                <div className="mt-6">
                  <a
                    href={cert.credentialUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex min-h-[44px] items-center gap-2 rounded-md border border-white/15 bg-[#090b0e] px-5 py-2.5 text-sm font-medium text-zinc-100 transition-colors duration-150 hover:border-emerald-400 hover:text-emerald-300 whitespace-nowrap shrink-0"
                  >
                    Verify Certificate
                    <ArrowUpRight className="h-4 w-4" />
                  </a>
                </div>
              </div>

              <div className="flex shrink-0 items-center gap-4 rounded-xl border border-emerald-500/30 bg-emerald-500/[0.06] px-6 py-5 lg:flex-col lg:text-center">
                <Award className="h-7 w-7 text-emerald-400" aria-hidden="true" />
                <div>
                  <p className="font-mono text-2xl font-bold text-zinc-100 tabular-nums">
                    {cert.score}
                  </p>
                  <p className="mt-0.5 text-xs font-semibold text-emerald-400">
                    {cert.recognition}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
