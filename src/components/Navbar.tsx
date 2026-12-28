import { useEffect, useState } from 'react';
import { Menu, X, FileDown } from 'lucide-react';
import { NAV_ITEMS, PROFILE } from '../data/profile';
import type { SectionId } from '../types/portfolio';

interface NavbarProps {
  activeSection: SectionId;
}

export function Navbar({ activeSection }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-40 transition-colors duration-300 ${
        scrolled
          ? 'bg-cosmic-900/85 border-b border-ice/10 backdrop-blur-md'
          : 'bg-transparent'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:px-8">
        <a
          href="#inicio"
          className="font-mono text-xs tracking-[0.2em] text-starlight uppercase"
        >
          CV <span className="text-ice/50">//</span> OBS
        </a>

        <nav aria-label="Navegación principal" className="hidden items-center gap-6 md:flex">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`group relative py-1 font-mono text-xs transition-colors ${
                  isActive ? 'text-starlight' : 'text-nebula hover:text-starlight'
                }`}
              >
                <span className="mr-1 text-ice/60">{item.code}.</span>
                {item.label}
                <span
                  className={`absolute right-0 -bottom-0.5 left-0 h-px origin-left bg-electric transition-transform duration-300 ${
                    isActive ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <a
            href={PROFILE.cvUrl}
            download
            className="inline-flex items-center gap-2 rounded-lg border border-ice/20 bg-cosmic-800/80 px-3.5 py-1.5 font-mono text-xs text-starlight transition hover:border-electric/60 hover:bg-electric/15"
          >
            <FileDown className="h-3.5 w-3.5 text-ice" />
            CV
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((prev) => !prev)}
          aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
          className="rounded-lg border border-ice/15 p-2 text-starlight md:hidden"
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {open && (
        <div className="border-b border-ice/10 bg-cosmic-900/95 px-5 py-4 backdrop-blur-md md:hidden">
          <nav className="flex flex-col gap-3">
            {NAV_ITEMS.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={() => setOpen(false)}
                className={`font-mono text-sm ${
                  activeSection === item.id ? 'text-ice' : 'text-nebula'
                }`}
              >
                <span className="mr-2 text-ice/60">{item.code}.</span>
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}