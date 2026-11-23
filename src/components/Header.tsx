import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BrandBeanMark } from './RubberHoseArt';

interface HeaderProps {
  onOpenCheckTable: () => void;
}

const NAV_LINKS = [
  { href: '#sobre', label: 'Sobre' },
  { href: '#cardapio', label: 'Cardápio' },
  { href: '#ambientes', label: 'Ambientes' },
  { href: '#diferenciais', label: 'Diferenciais' },
  { href: '#depoimentos', label: 'Depoimentos' },
];

export const Header: React.FC<HeaderProps> = ({ onOpenCheckTable }) => {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-[#FAF5E8]/95 backdrop-blur-sm border-b-2 border-[#161310]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single-line Brand Wordmark */}
        <a
          href="#topo"
          className="flex items-center gap-2.5 text-[#161310] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161310]"
        >
          <BrandBeanMark className="w-8 h-8 shrink-0" />
          <span className="font-display text-xl sm:text-2xl font-extrabold tracking-tight">
            Coffe
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#3A3128]"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-[#161310] hover:text-[#161310] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161310]"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={onOpenCheckTable}
            className="ink-btn-primary px-4 py-2 text-xs sm:text-sm font-bold whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#161310]"
          >
            Conferir Mesa
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={mobileOpen}
            className="lg:hidden p-2 border-2 border-[#161310] bg-[#FFFDF6] text-[#161310] hover:bg-[#EDE2C8] transition-colors cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <nav
          aria-label="Menu móvel"
          className="lg:hidden border-t-2 border-[#161310] bg-[#FAF5E8] px-4 py-4 space-y-2"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2.5 px-3 text-sm font-semibold text-[#161310] hover:bg-[#EDE2C8] border-b border-[#161310]/15 transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>
      )}
    </header>
  );
};
