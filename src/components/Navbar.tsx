
import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X } from 'lucide-react';
import { SoundController } from './SoundController';
import { soundEngine } from '../utils/sound';

interface NavbarProps {
  onNavigate?: () => void;
}

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'EVENTS', href: '#events' },
  { label: 'ABOUT', href: '#about' },
];

export const Navbar: React.FC<NavbarProps> = ({ onNavigate }) => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    e.preventDefault();
    soundEngine.playNav();
    setMobileOpen(false);
    onNavigate?.();

    const target = document.querySelector(href);

    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 z-50 box-border w-full px-2 pt-2 sm:px-6 sm:pt-4">

      <nav
        aria-label="Primary Navigation"
        className={`mx-auto flex w-full max-w-7xl box-border items-center justify-between gap-2 rounded-sm border px-2.5 py-2 transition-all duration-300 sm:gap-4 sm:px-6 sm:py-2.5 ${scrolled
          ? 'border-white/15 bg-[#080808]/90 shadow-[0_10px_40px_rgba(0,0,0,0.75)] backdrop-blur-xl'
          : 'border-white/10 bg-[#080808]/75 backdrop-blur-md'
          }`}
      >

        {/* BRANDING */}

        <a
          href="#home"
          onClick={(e) => handleLinkClick(e, '#home')}
          onMouseEnter={() => soundEngine.playHover()}
          className="group flex min-w-0 flex-1 items-center gap-2 text-left sm:gap-2.5"
        >
          <span
            className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#00E5FF] shadow-[0_0_8px_#00E5FF] transition-transform duration-300 group-hover:scale-125 sm:h-2 sm:w-2"
            aria-hidden="true"
          />

          <div className="flex min-w-0 flex-col gap-1 leading-tight">

            <span className="whitespace-nowrap font-mono text-[8px] tracking-[0.055em] text-[#00E5FF]/90 sm:text-[10px] sm:tracking-[0.16em]">
              ST. JOSEPH'S UNIVERSITY | B-BLOCK
            </span>

            <span className="whitespace-nowrap font-mono text-[10px] font-bold tracking-[0.10em] text-[#F5F5F5] transition-colors group-hover:text-[#00E5FF] sm:text-sm sm:tracking-[0.18em]">
              CYBERNETICS <span className="text-[#FF2D95]">×</span> PRATIBHA
            </span>

          </div>
        </a>

        {/* DESKTOP NAVIGATION */}

        <div className="hidden shrink-0 items-center gap-7 md:flex">

          <ul className="flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item.href)}
                  onMouseEnter={() => soundEngine.playHover()}
                  className="group relative py-1 font-mono text-xs tracking-[0.2em] text-[#F5F5F5]/75 transition-colors duration-200 hover:text-[#00E5FF]"
                >
                  {item.label}

                  <span className="absolute bottom-0 left-0 h-[1px] w-0 bg-[#00E5FF] shadow-[0_0_8px_#00E5FF] transition-all duration-300 group-hover:w-full" />
                </a>
              </li>
            ))}
          </ul>

          <div className="h-4 w-[1px] bg-white/15" />

          <SoundController />

        </div>

        {/* MOBILE CONTROLS */}

        <div className="flex shrink-0 items-center gap-1.5 md:hidden">

          <SoundController className="!gap-1 !px-2 !py-1.5 !text-[9px]" />

          <button
            type="button"
            onClick={() => {
              soundEngine.playNav();
              setMobileOpen((prev) => !prev);
            }}
            aria-label={
              mobileOpen
                ? 'Close navigation menu'
                : 'Open navigation menu'
            }
            aria-expanded={mobileOpen}
            className="inline-flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-sm border border-white/15 bg-white/[0.03] text-[#F5F5F5] transition-colors hover:border-[#00E5FF]/60 hover:text-[#00E5FF] sm:h-10 sm:w-10"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </button>

        </div>

      </nav>

      {/* MOBILE DROPDOWN */}

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{
              duration: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mx-auto mt-2 max-w-7xl overflow-hidden rounded-sm border border-white/15 bg-[#080808]/95 p-4 shadow-[0_20px_50px_rgba(0,0,0,0.85)] backdrop-blur-xl md:hidden"
          >
            <ul className="flex flex-col gap-1">
              {NAV_ITEMS.map((item, idx) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLinkClick(e, item.href)}
                    className="flex min-h-[48px] items-center justify-between rounded-sm px-3 font-mono text-sm tracking-[0.2em] text-[#F5F5F5]/85 transition-colors hover:bg-white/[0.05] hover:text-[#00E5FF]"
                  >
                    <span>{item.label}</span>
                    <span className="text-[11px] text-white/35">
                      0{idx + 1}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </AnimatePresence>

    </header>
  );
};
