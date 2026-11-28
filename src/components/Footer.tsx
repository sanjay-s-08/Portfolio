import { PROFILE } from '../data/portfolio';

export default function Footer() {
  return (
    <footer className="no-print border-t border-white/12 bg-[#031823]/92 py-8 backdrop-blur-sm">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-4 px-6 text-xs text-[#dce968] sm:flex-row sm:items-center lg:px-8">
        <p>
          © 2026 {PROFILE.name}
          <span aria-hidden="true" className="mx-2 text-[#eaff35]/35">
            ·
          </span>
          {PROFILE.location}
        </p>

        <div className="flex flex-wrap items-center gap-5">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#eaff35]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[#eaff35]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="transition-colors hover:text-[#eaff35]"
          >
            Email
          </a>
          <a
            href="#home"
            className="text-[#eaff35] transition-all hover:text-[#f7ff9e] hover:drop-shadow-[0_0_8px_rgba(234,255,53,0.4)]"
          >
            Back to top
          </a>
        </div>
      </div>
    </footer>
  );
}
