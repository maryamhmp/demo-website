import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onNavigate: (id: string) => void;
}

const NAV_LINKS = [
  { label: 'Research', target: 'research' },
  { label: 'Tools', target: 'tools' },
  { label: 'Publications', target: 'publications' },
  { label: 'People', target: 'people' },
  { label: 'About', target: 'about' },
];

export function Navbar({ onNavigate }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleLinkClick = (target: string) => {
    setMobileOpen(false);
    onNavigate(target);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-300 ${
        scrolled
          ? 'bg-[#080B0E]/90 backdrop-blur-md border-b border-white/10'
          : 'bg-transparent border-b border-white/5'
      }`}
    >
      <div className="max-w-[1440px] mx-auto px-6 lg:px-12 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <a
          href="#top"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('top');
          }}
          className="font-display text-lg font-bold tracking-tight text-[#F1EFE8] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0]"
        >
          CAEH
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-sm font-medium text-[#F1EFE8]/75"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
              className="hover:text-[#F1EFE8] transition-colors whitespace-nowrap shrink-0 py-1 border-b border-transparent hover:border-[#00B8B0] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#collaborate"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('collaborate');
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-xs font-mono tracking-wider uppercase text-[#F1EFE8] border border-white/25 hover:border-[#00B8B0] hover:text-[#00B8B0] transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#00B8B0]"
          >
            Collaborate
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 text-[#F1EFE8] border border-white/15 hover:border-[#00B8B0] transition-colors"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#080B0E] border-b border-white/10 px-6 py-6 flex flex-col gap-4">
          {NAV_LINKS.map((link) => (
            <a
              key={link.target}
              href={`#${link.target}`}
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick(link.target);
              }}
              className="text-base font-medium text-[#F1EFE8]/85 hover:text-[#00B8B0] py-2 border-b border-white/5"
            >
              {link.label}
            </a>
          ))}
          <a
            href="#collaborate"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('collaborate');
            }}
            className="mt-2 inline-flex items-center justify-center px-4 py-3 text-xs font-mono tracking-wider uppercase text-[#080B0E] bg-[#F1EFE8] font-medium"
          >
            Collaborate
          </a>
        </div>
      )}
    </header>
  );
}
