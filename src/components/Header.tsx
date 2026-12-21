import { useState } from 'react';
import { Menu, Search, X } from 'lucide-react';
import { RouteName } from '../types/editorial';
import { SOCIAL_LINKS } from '../data/people';
import { UltraTalksLogo } from './Media';

interface HeaderProps {
  activeRoute: RouteName;
  onNavigate: (href: string) => void;
  onOpenSearch: () => void;
}

const NAV_ITEMS: Array<{ label: string; href: string; routes: RouteName[] }> = [
  { label: 'Início', href: '/', routes: ['home'] },
  { label: 'Artigos & Clippings', href: '/artigos', routes: ['artigos', 'artigo'] },
  { label: 'Sobre', href: '/sobre', routes: ['sobre'] },
  { label: 'Contato', href: '/contato', routes: ['contato'] },
];

export function Header({ activeRoute, onNavigate, onOpenSearch }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (href: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    setMobileOpen(false);
    onNavigate(href);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-[#E2E8F0]">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-6 lg:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="/"
          onClick={(e) => handleLinkClick('/', e)}
          aria-label="UltraTalks — Ir para o início"
          className="inline-flex items-center whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-[#1EB5B8] rounded-sm"
        >
          <UltraTalksLogo variant="light" />
        </a>

        {/* Zone 2: Single-line navigation */}
        <nav
          aria-label="Navegação principal"
          className="hidden md:flex items-center gap-7 lg:gap-8"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.routes.includes(activeRoute);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(item.href, e)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-[#083D47]'
                    : 'text-[#475569] hover:text-[#083D47]'
                }`}
              >
                {item.label}
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="absolute left-0 right-0 -bottom-[19px] h-[2px] bg-[#1EB5B8]"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Quick search + Primary CTA */}
        <div className="flex items-center gap-2 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Buscar artigos e clippings"
            className="w-10 h-10 inline-flex items-center justify-center rounded-md text-[#475569] hover:text-[#083D47] hover:bg-[#F4F8F9] transition-colors cursor-pointer shrink-0"
          >
            <Search className="w-[18px] h-[18px]" strokeWidth={1.9} />
          </button>

          <a
            href={SOCIAL_LINKS.newsletter}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex items-center justify-center h-9 px-4 rounded-md bg-[#083D47] hover:bg-[#062B33] text-white text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 transition-colors"
          >
            Assinar ClippInsiders
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu de navegação' : 'Abrir menu de navegação'}
            aria-expanded={mobileOpen}
            className="md:hidden w-10 h-10 inline-flex items-center justify-center rounded-md text-[#083D47] hover:bg-[#F4F8F9] transition-colors cursor-pointer shrink-0"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Navegação mobile"
          className="md:hidden border-t border-[#E2E8F0] bg-white px-4 py-4 space-y-1"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = item.routes.includes(activeRoute);
            return (
              <a
                key={item.href}
                href={item.href}
                onClick={(e) => handleLinkClick(item.href, e)}
                aria-current={isActive ? 'page' : undefined}
                className={`block px-3 py-2.5 rounded-md text-sm font-medium transition-colors ${
                  isActive
                    ? 'bg-[#F4F8F9] text-[#083D47]'
                    : 'text-[#475569] hover:bg-[#F4F8F9] hover:text-[#083D47]'
                }`}
              >
                {item.label}
              </a>
            );
          })}
          <div className="pt-3 mt-2 border-t border-[#E2E8F0]">
            <a
              href={SOCIAL_LINKS.newsletter}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMobileOpen(false)}
              className="flex items-center justify-center w-full h-11 px-4 rounded-md bg-[#083D47] text-white text-sm font-semibold"
            >
              Assinar ClippInsiders
            </a>
          </div>
        </nav>
      )}
    </header>
  );
}
