import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="no-print border-t border-white/10 bg-[#090b0e] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-zinc-400 sm:flex-row sm:items-center lg:px-8">
        <p>
          © 2026 {PROFILE.name}
          <span aria-hidden="true" className="mx-2 text-zinc-700">
            ·
          </span>
          {PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-100"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-zinc-100"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-zinc-100"
          >
            Email
          </a>
          <a href="#home" className="text-emerald-400 transition-colors hover:text-emerald-300">
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
