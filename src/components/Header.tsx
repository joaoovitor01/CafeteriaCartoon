import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { motion } from 'motion/react';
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

        {/* Zone 2: 5 concise single-line text links with playful rubber-hose animation */}
        <nav
          aria-label="Navegação principal"
          className="hidden lg:flex items-center gap-7 text-sm font-semibold text-[#3A3128]"
        >
          {NAV_LINKS.map((link, idx) => (
            <motion.a
              key={link.href}
              href={link.href}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                type: 'spring',
                stiffness: 360,
                damping: 20,
                delay: idx * 0.05,
              }}
              whileHover={{
                y: -2,
                scale: 1.05,
                rotate: idx % 2 === 0 ? -1.5 : 1.5,
              }}
              whileTap={{ scale: 0.95, y: 1 }}
              className="group relative whitespace-nowrap shrink-0 py-1 text-[#3A3128] hover:text-[#161310] transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#161310]"
            >
              <span>{link.label}</span>
              <span
                className="pointer-events-none absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#161310] origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-200"
                aria-hidden="true"
              />
            </motion.a>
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
