import { useState } from 'react';
import { motion, useReducedMotion, useScroll, useSpring } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface NavbarProps {
  onOpenResume: () => void;
}

const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Credentials', href: '#credentials' },
  { label: 'Contact', href: '#contact' },
];

export default function Navbar({ onOpenResume }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 240,
    damping: 32,
    restDelta: 0.001,
  });

  return (
    <>
      {/* Subtle Top-Edge Scroll Progress Bar pinned at the very top of the page */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-white/[0.04]"
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-emerald-500 via-emerald-400 to-teal-300 shadow-[0_0_10px_rgba(16,185,129,0.5)] will-change-transform"
          style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
        />
      </div>

      <header className="no-print sticky top-0 z-40 w-full border-b border-white/10 bg-[#090b0e]/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight text-zinc-100 transition-colors hover:text-emerald-400 whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-medium text-zinc-400 transition-colors duration-150 hover:text-zinc-100 whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-emerald-400 after:transition-transform after:duration-200 hover:after:scale-x-100"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={onOpenResume}
              className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-md border border-emerald-500/40 bg-emerald-500/10 px-4 py-2 text-xs font-semibold tracking-wide text-emerald-300 transition-colors duration-150 hover:border-emerald-400 hover:bg-emerald-500 hover:text-zinc-950 whitespace-nowrap shrink-0 cursor-pointer"
            >
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-white/10 text-zinc-200 transition-colors hover:border-white/25 hover:text-white cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/10 bg-[#090b0e] px-6 py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-zinc-300 transition-colors hover:text-emerald-400"
                >
                  {item.label}
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-emerald-500 px-4 py-2.5 text-sm font-semibold text-zinc-950 transition-colors hover:bg-emerald-400 cursor-pointer"
              >
                View Resume
              </button>
            </nav>
          </div>
        )}
      </header>
    </>
  );
}
