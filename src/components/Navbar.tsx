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
      {/* Illuminated Top-Edge Scroll Progress Bar */}
      <div
        aria-hidden="true"
        className="no-print pointer-events-none fixed top-0 right-0 left-0 z-50 h-[3px] bg-white/[0.06]"
      >
        <motion.div
          className="h-full w-full origin-left bg-gradient-to-r from-[#38bdf8] via-[#eaff35] to-[#f7ff9e] shadow-[0_0_14px_rgba(234,255,53,0.75)] will-change-transform"
          style={{ scaleX: shouldReduceMotion ? scrollYProgress : smoothProgress }}
        />
      </div>

      <header className="no-print sticky top-0 z-40 w-full border-b border-white/12 bg-[#041f2c]/88 shadow-[0_4px_24px_rgba(2,18,26,0.5)] backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-8 px-6 lg:px-8">
          {/* Zone 1: Single-line Brand Wordmark */}
          <a
            href="#home"
            className="font-display text-lg font-bold tracking-tight text-[#eaff35] transition-all duration-150 hover:text-[#f6ff9c] hover:drop-shadow-[0_0_10px_rgba(234,255,53,0.4)] whitespace-nowrap shrink-0"
          >
            {PROFILE.name}
          </a>

          {/* Zone 2: Concise single-line navigation links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="relative py-1 text-sm font-medium text-[#d8eb52] transition-all duration-150 hover:text-[#eaff35] hover:drop-shadow-[0_0_8px_rgba(234,255,53,0.35)] whitespace-nowrap shrink-0 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:scale-x-0 after:bg-gradient-to-r after:from-[#eaff35] after:to-[#38bdf8] after:transition-transform after:duration-200 hover:after:scale-x-100"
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
              className="hidden md:inline-flex min-h-[40px] items-center justify-center rounded-md border border-[#eaff35]/55 bg-[#eaff35]/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#eaff35] shadow-[inset_0_1px_0_rgba(234,255,53,0.2)] transition-all duration-150 hover:border-[#eaff35] hover:bg-[#eaff35] hover:text-[#031721] hover:shadow-[0_0_20px_rgba(234,255,53,0.45)] whitespace-nowrap shrink-0 cursor-pointer"
            >
              Resume
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden min-h-[44px] min-w-[44px] items-center justify-center rounded-md border border-[#eaff35]/30 text-[#eaff35] transition-colors hover:border-[#eaff35] cursor-pointer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileOpen && (
          <div className="md:hidden border-t border-white/12 bg-[#031924] px-6 py-4">
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex min-h-[44px] items-center text-sm font-medium text-[#eaff35] transition-colors hover:text-[#f6ff9c]"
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
                className="mt-2 flex min-h-[44px] w-full items-center justify-center rounded-md bg-[#eaff35] px-4 py-2.5 text-sm font-semibold text-[#031721] shadow-[0_0_18px_rgba(234,255,53,0.35)] transition-colors hover:bg-[#f2ff70] cursor-pointer"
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
