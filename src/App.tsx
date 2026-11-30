import React, { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import {
  ArrowRight,
  Calendar,
  MapPin,
  Clock,
  Star,
  Check,
  Coffee,
  Utensils,
  Flame,
  Home,
} from 'lucide-react';
import {
  AMBIENTES,
  Ambiente,
  CAFE_INFO,
  COFFEE_MICROLOTS,
  DIFERENCIAIS,
  MENU_FILTER_TABS,
  MENU_ITEMS,
  MenuFilterCategory,
  MenuItem,
  TESTIMONIALS,
} from './data/cafeData';
import {
  AboutCarafeMascotAnimated,
  AmbienteIllustration,
  BrandBeanMark,
  CartoonSteamPuffs,
  CustomerPortraitArt,
  HeroCoffeeMascotAnimated,
  MenuItemIllustration,
  VintageSunburst,
} from './components/RubberHoseArt';
import { Header } from './components/Header';
import { AnimatedSectionTitle } from './components/AnimatedSectionTitle';
import {
  CheckTableModal,
  ItemDetailModal,
} from './components/Modals';

const FEATURED_IDS = new Set([
  'cafe-geisha',
  'cafe-espresso-duplo',
  'cappuccino-italiano',
  'drink-espresso-tonic',
  'bruschetta-parma-figo',
  'bruschetta-pomodoro-basilico',
  'carne-mignon-molho-cafe',
  'doce-tiramisu-tradicional',
]);

const HIGHLIGHT_ICONS = [Coffee, Flame, Utensils, Home];

export default function App() {
  const [activeCategory, setActiveCategory] = useState<MenuFilterCategory>('all');
  const [showAllMenu, setShowAllMenu] = useState(false);
  const [activeAmbienteId, setActiveAmbienteId] = useState<Ambiente['id']>('salao');
  const [selectedMicrolotId, setSelectedMicrolotId] = useState(COFFEE_MICROLOTS[0].id);

  // Modals
  const [checkTableOpen, setCheckTableOpen] = useState(false);
  const [checkTableZone, setCheckTableZone] = useState<Ambiente['id']>('salao');
  const [detailItem, setDetailItem] = useState<MenuItem | null>(null);

  // Newsletter state
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSuccess, setNewsletterSuccess] = useState(false);

  // Interactive mascot comic speech reaction
  const [heroCheers, setHeroCheers] = useState(0);
  const [aboutCheers, setAboutCheers] = useState(0);

  const openCheckTable = (zone: Ambiente['id'] = 'salao') => {
    setCheckTableZone(zone);
    setCheckTableOpen(true);
  };

  const filteredMenu =
    activeCategory === 'all'
      ? showAllMenu
        ? MENU_ITEMS
        : MENU_ITEMS.filter((item) => FEATURED_IDS.has(item.id))
      : MENU_ITEMS.filter((item) => item.filterGroup === activeCategory);

  const activeAmbiente = AMBIENTES.find((a) => a.id === activeAmbienteId) || AMBIENTES[0];
  const selectedMicrolot =
    COFFEE_MICROLOTS.find((m) => m.id === selectedMicrolotId) || COFFEE_MICROLOTS[0];

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.includes('@')) return;
    setNewsletterSuccess(true);
    setNewsletterEmail('');
  };

  return (
    <MotionConfig reducedMotion="user">
    <div id="topo" className="min-h-screen vintage-paper-canvas text-[#161310] selection:bg-[#161310] selection:text-[#FAF5E8]">
      {/* 01 — HEADER */}
      <Header onOpenCheckTable={() => openCheckTable('salao')} />

      <main>
        {/* 02 — HERO SECTION */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pt-10 pb-16 sm:pt-14 sm:pb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Left Editorial Column */}
            <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
              <motion.div
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ type: 'spring', stiffness: 320, damping: 22 }}
                className="inline-flex items-center gap-2 text-[#4F311C]"
              >
                <svg
                  viewBox="0 0 24 24"
                  className="w-3.5 h-3.5 shrink-0 animate-musical"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" />
                </svg>
                <p className="text-xs sm:text-sm font-semibold tracking-wide">
                  {CAFE_INFO.tagline} · {CAFE_INFO.neighborhood}
                </p>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 22, scaleY: 0.84, scaleX: 1.05 }}
                animate={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                whileHover={{ scale: 1.015, rotate: -0.35 }}
                style={{ fontSize: 'clamp(2.35rem, 4.4vw, 3.85rem)', transformOrigin: 'left bottom' }}
                className="font-display font-black tracking-tight text-[#161310] leading-[1.06] text-balance max-w-2xl"
              >
                Onde o café especial encontra a{' '}
                <motion.span
                  className="relative inline-block italic"
                  animate={{
                    rotate: [0, -1.2, 1, -0.6, 0],
                    y: [0, -2, 0, -1, 0],
                  }}
                  transition={{
                    duration: 3.8,
                    repeat: Infinity,
                    repeatDelay: 1.4,
                    ease: 'easeInOut',
                  }}
                  whileHover={{ scale: 1.04, rotate: -1.5 }}
                >
                  <span>alta gastronomia</span>
                  <motion.span
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1], delay: 0.15 }}
                    style={{ transformOrigin: 'left' }}
                    className="block h-1.5 bg-[#4F311C] -mt-1"
                    aria-hidden="true"
                  />
                </motion.span>
                .
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 16, scaleY: 0.94 }}
                animate={{ opacity: 1, y: 0, scaleY: 1 }}
                transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.16 }}
                whileHover={{ x: 4 }}
                className="text-base sm:text-lg text-[#3A3128] leading-relaxed max-w-xl"
              >
                Microlotes raros avaliados acima de 88 pontos SCA, bruschettas em pão levain tostado na
                lenha e cortes nobres na brasa, servidos em uma casa de alma clássica e traço artesanal.
              </motion.p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href="#cardapio"
                  className="ink-btn-primary px-6 py-3.5 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0"
                >
                  <span>Explorar o Cardápio</span>
                  <ArrowRight className="w-4 h-4" />
                </a>

                <button
                  type="button"
                  onClick={() => openCheckTable('salao')}
                  className="ink-btn-secondary px-6 py-3.5 text-sm font-bold inline-flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <Calendar className="w-4 h-4 text-[#4F311C]" />
                  <span>Conferir Mesa</span>
                </button>
              </div>

              {/* Crisp Proof Strip */}
              <motion.div
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ type: 'spring', stiffness: 260, damping: 22, delay: 0.24 }}
                className="pt-6 border-t-2 border-[#161310]/20 grid grid-cols-3 gap-4 max-w-lg"
              >
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.28 }}
                  whileHover={{ y: -4, scale: 1.05, rotate: -1 }}
                  className="cursor-default"
                >
                  <motion.span
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
                    className="block font-display text-2xl font-extrabold font-mono-tabular"
                  >
                    88+ pts
                  </motion.span>
                  <span className="text-xs text-[#4F311C] font-medium">Classificação SCA</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.36 }}
                  whileHover={{ y: -4, scale: 1.05, rotate: 1 }}
                  className="cursor-default"
                >
                  <motion.span
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.45 }}
                    className="block font-display text-2xl font-extrabold font-mono-tabular"
                  >
                    100%
                  </motion.span>
                  <span className="text-xs text-[#4F311C] font-medium">Origem Rastreável</span>
                </motion.div>
                <motion.div
                  initial={{ opacity: 0, y: 12, scale: 0.9 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 18, delay: 0.44 }}
                  whileHover={{ y: -4, scale: 1.05, rotate: -1 }}
                  className="cursor-default"
                >
                  <motion.span
                    animate={{ y: [0, -2, 0] }}
                    transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut', delay: 0.9 }}
                    className="inline-flex items-center gap-1 font-display text-2xl font-extrabold font-mono-tabular"
                  >
                    <span>4,9</span>
                    <span className="inline-block animate-musical text-[#4F311C]">★</span>
                  </motion.span>
                  <span className="block text-xs text-[#4F311C] font-medium">+1.200 Avaliações</span>
                </motion.div>
              </motion.div>
            </div>

            {/* Right Illustrated Rubber-Hose Poster Frame */}
            <div className="lg:col-span-5 flex flex-col">
              <div className="relative flex-1 bg-[#FAF5E8] ink-box p-5 sm:p-7 flex flex-col justify-between">
                {/* Inner double vintage frame */}
                <div className="border border-[#161310]/30 p-4 sm:p-5 flex-1 flex flex-col items-center justify-center relative overflow-hidden bg-[#FFFDF6]">
                  {/* Slow rotating 1930s sunburst backdrop */}
                  <VintageSunburst className="absolute w-72 h-72 pointer-events-none animate-sunburst" />

                  {/* Rising animated cartoon steam */}
                  <CartoonSteamPuffs className="w-28 h-14 relative z-10 -mb-3 animate-steam-float" />

                  {/* Comic speech pop on click */}
                  <AnimatePresence>
                    {heroCheers > 0 && (
                      <motion.div
                        key={heroCheers}
                        initial={{ opacity: 0, scale: 0.6, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.85, y: -8 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                        className="absolute top-4 right-4 z-20 px-3 py-1.5 bg-[#FFFDF6] border-2 border-[#161310] shadow-[3px_3px_0_#161310] font-display italic text-xs font-bold"
                      >
                        Café fresco na hora! ♪
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {/* Main Interactive Animated Rubber Hose Coffee Character */}
                  <div className="relative z-10 w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center cursor-pointer">
                    <HeroCoffeeMascotAnimated
                      onCelebrate={() => setHeroCheers((c) => c + 1)}
                      className="w-full h-full"
                    />
                  </div>
                </div>

                {/* Harvest Star Caption Strip */}
                <div className="pt-4 mt-4 border-t-2 border-[#161310] flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-xs font-semibold text-[#4F311C]">
                      Destaque da Safra · SCA 90.5 pts
                    </p>
                    <h2 className="font-display text-lg font-extrabold truncate">
                      V60 Geisha do Cerrado Mineiro
                    </h2>
                  </div>
                  <button
                    type="button"
                    onClick={() => setDetailItem(MENU_ITEMS[0])}
                    className="ink-btn-secondary px-3.5 py-2 text-xs font-bold font-mono-tabular whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    R$ 24,90
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Animated 1930s Vintage Film-Reel Marquee Ticker */}
        <div
          className="border-y-2 border-[#161310] bg-[#161310] text-[#FAF5E8] py-3 overflow-hidden marquee-wrapper select-none"
          aria-hidden="true"
        >
          <div className="animate-marquee flex items-center gap-8 text-xs sm:text-sm font-display italic tracking-wide">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center gap-8 shrink-0 pr-8">
                <span>Cafés Especiais SCA 88+</span>
                <span>★</span>
                <span>Torra Artesanal Semanal em Tambor</span>
                <span>★</span>
                <span>Pães Levain Assados no Forno de Lastro</span>
                <span>★</span>
                <span>Bruschettas &amp; Cortes na Brasa</span>
                <span>★</span>
                <span>Quatro Ambientes nos Jardins</span>
                <span>★</span>
              </div>
            ))}
          </div>
        </div>

        {/* 03 — SOBRE A CAFETERIA */}
        <section id="sobre" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            {/* Vintage Character Frame */}
            <motion.div
              className="lg:col-span-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 'some' }}
              transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            >
              <div className="relative bg-[#FAF5E8] ink-box p-6 sm:p-8">
                <div className="bg-[#FFFDF6] border border-[#161310]/30 p-6 flex flex-col items-center justify-center relative">
                  <AnimatePresence>
                    {aboutCheers > 0 && (
                      <motion.div
                        key={aboutCheers}
                        initial={{ opacity: 0, scale: 0.6, y: 12 }}
                        animate={{ opacity: 1, scale: 1, y: 0 }}
                        exit={{ opacity: 0, scale: 0.85, y: -8 }}
                        transition={{ type: 'spring', stiffness: 420, damping: 20 }}
                        className="absolute top-4 left-4 z-20 px-3 py-1.5 bg-[#EDE2C8] border-2 border-[#161310] shadow-[3px_3px_0_#161310] font-display italic text-xs font-bold"
                      >
                        Sinta-se em casa!
                      </motion.div>
                    )}
                  </AnimatePresence>

                  <div className="w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center cursor-pointer">
                    <AboutCarafeMascotAnimated
                      onCelebrate={() => setAboutCheers((c) => c + 1)}
                      className="w-full h-full"
                    />
                  </div>
                  <div className="w-full pt-4 mt-2 border-t-2 border-[#161310] flex items-center justify-between text-xs">
                    <span className="font-display italic font-bold text-sm">
                      12 Anos de Tradição
                    </span>
                    <span className="font-mono-tabular font-semibold text-[#4F311C]">
                      Torrefação Própria
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Editorial Copy */}
            <div className="lg:col-span-7 space-y-6">
              <AnimatedSectionTitle
                kicker="Sobre a Coffe"
                title="Uma celebração ao tempo lento e ao sabor autêntico."
              />

              <div className="space-y-4 text-sm sm:text-base text-[#3A3128] leading-relaxed">
                <p>
                  A <strong className="text-[#161310]">Coffe</strong> nasceu do desejo de
                  erguer um refúgio acolhedor em meio ao ritmo apressado da cidade. Acreditamos que
                  o café não é apenas uma bebida cotidiana, mas um ritual de pausa, conversa e
                  reconexão sensorial.
                </p>
                <p>
                  Nossa equipe percorre as principais montanhas produtoras do Brasil — do{' '}
                  <em>Cerrado Mineiro</em> ao <em>Caparaó</em> e à <em>Chapada Diamantina</em> —
                  selecionando fazendas familiares que praticam colheita seletiva manual e comércio
                  direto e justo.
                </p>
              </div>

              {/* Clean Hairline Pillars (no thick left borders!) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2 border-t-2 border-[#161310]/20">
                <div className="pt-3 space-y-1">
                  <h3 className="font-display font-bold text-base">Água Remineralizada</h3>
                  <p className="text-xs text-[#3A3128] leading-relaxed">
                    Controle rigoroso de pH e teor de magnésio para exaltar a doçura natural do grão.
                  </p>
                </div>
                <div className="pt-3 space-y-1">
                  <h3 className="font-display font-bold text-base">Forno de Lastro</h3>
                  <p className="text-xs text-[#3A3128] leading-relaxed">
                    Pães levain, focaccias e croissants de manteiga francesa assados diariamente na casa.
                  </p>
                </div>
                <div className="pt-3 space-y-1">
                  <h3 className="font-display font-bold text-base">Cozinha &amp; Café</h3>
                  <p className="text-xs text-[#3A3128] leading-relaxed">
                    Pratos nobres e sobremesas concebidos para harmonizar com cada método de extração.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 04 — CARDÁPIO EM DESTAQUE */}
        <section id="cardapio" className="bg-[#FAF5E8] border-y-2 border-[#161310] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-10">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="space-y-3 max-w-2xl">
                <AnimatedSectionTitle
                  kicker="Cardápio Artesanal"
                  title="Extrações especiais, bruschettas e pratos da casa."
                />
                <p className="text-sm text-[#3A3128]">
                  Clique em qualquer item para consultar origem, notas sensoriais e valores.
                </p>
              </div>
            </div>

            {/* Category Filter Bar */}
            <div
              role="tablist"
              aria-label="Categorias do cardápio"
              className="flex flex-wrap items-center gap-2.5"
            >
              {MENU_FILTER_TABS.map((tab) => {
                const active = activeCategory === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(tab.id)}
                    className={`px-4 py-2 text-xs sm:text-sm font-bold border-2 border-[#161310] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                      active
                        ? 'bg-[#161310] text-[#FFFDF6]'
                        : 'bg-[#FFFDF6] text-[#161310] hover:bg-[#EDE2C8]'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            {/* Animated Product Grid */}
            <motion.div
              key={`${activeCategory}-${showAllMenu}`}
              initial={{ opacity: 0.4, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
            >
              {filteredMenu.map((item, idx) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 14, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  transition={{
                    type: 'spring',
                    stiffness: 340,
                    damping: 24,
                    delay: Math.min(idx * 0.04, 0.24),
                  }}
                  whileHover={{ y: -4 }}
                  className="bg-[#FFFDF6] ink-box-sm flex flex-col justify-between group"
                >
                  <div>
                    {/* Hand-inked Cartoon Illustration Box */}
                    <button
                      type="button"
                      onClick={() => setDetailItem(item)}
                      className="w-full h-44 bg-[#EDE2C8]/65 border-b-2 border-[#161310] p-4 flex items-center justify-center overflow-hidden cursor-pointer focus-visible:outline-2 focus-visible:outline-[#161310]"
                    >
                      <MenuItemIllustration
                        category={item.category}
                        itemId={item.id}
                        className="w-44 h-36 transition-transform duration-200 group-hover:scale-105"
                      />
                    </button>

                    <div className="p-4 space-y-2">
                      <p className="text-[11px] font-semibold text-[#4F311C] truncate">
                        {item.categoryLabel}
                      </p>

                      <h3 className="font-display text-lg font-extrabold leading-snug">
                        <button
                          type="button"
                          onClick={() => setDetailItem(item)}
                          className="text-left hover:underline cursor-pointer"
                        >
                          {item.name}
                        </button>
                      </h3>

                      <p className="text-xs text-[#3A3128] leading-relaxed line-clamp-3">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  <div className="px-4 py-3 border-t-2 border-[#161310]/15 flex items-center justify-between gap-2">
                    <span className="font-mono-tabular font-bold text-base text-[#161310]">
                      R$ {item.price.toFixed(2).replace('.', ',')}
                    </span>

                    <button
                      type="button"
                      onClick={() => setDetailItem(item)}
                      className="px-3 py-1.5 text-xs font-bold border-2 border-[#161310] bg-[#EDE2C8] hover:bg-[#161310] hover:text-[#FFFDF6] transition-colors cursor-pointer whitespace-nowrap"
                    >
                      Ver Detalhes
                    </button>
                  </div>
                </motion.article>
              ))}
            </motion.div>

            {activeCategory === 'all' && (
              <div className="flex justify-center pt-2">
                <button
                  type="button"
                  onClick={() => setShowAllMenu((prev) => !prev)}
                  className="ink-btn-secondary px-6 py-3 text-xs sm:text-sm font-bold cursor-pointer"
                >
                  {showAllMenu
                    ? 'Mostrar Seleção em Destaque (8 itens)'
                    : `Ver Cardápio Completo (${MENU_ITEMS.length} itens)`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 05 — NOSSA EXPERIÊNCIA (AMBIENTES) */}
        <section id="ambientes" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <AnimatedSectionTitle
              kicker="Nossa Experiência"
              title="Quatro ambientes para cada ritmo do seu dia."
              className="max-w-2xl"
            />
            <p className="text-sm text-[#3A3128] max-w-md">
              Madeira natural, acústica confortável e iluminação intimista pensados para leitura,
              encontros ou trabalho sem distrações.
            </p>
          </div>

          {/* Ambiente Tabs */}
          <div className="flex flex-wrap gap-2.5" role="tablist" aria-label="Ambientes da cafeteria">
            {AMBIENTES.map((amb) => {
              const active = activeAmbienteId === amb.id;
              return (
                <button
                  key={amb.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveAmbienteId(amb.id)}
                  className={`px-4 py-2.5 text-xs sm:text-sm font-bold border-2 border-[#161310] whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                    active
                      ? 'bg-[#161310] text-[#FFFDF6]'
                      : 'bg-[#FAF5E8] text-[#161310] hover:bg-[#FFFDF6]'
                  }`}
                >
                  {amb.name}
                </button>
              );
            })}
          </div>

          {/* Active Ambiente Vintage Showcase */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeAmbiente.id}
              initial={{ opacity: 0, y: 10, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -8, scale: 0.99 }}
              transition={{ type: 'spring', stiffness: 320, damping: 26 }}
              className="bg-[#FAF5E8] ink-box p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
            >
              <div className="lg:col-span-7 bg-[#FFFDF6] border-2 border-[#161310] p-3 sm:p-4 overflow-hidden">
                <AmbienteIllustration
                  zone={activeAmbiente.id}
                  className="w-full h-56 sm:h-72 object-contain"
                />
              </div>

              <div className="lg:col-span-5 space-y-4">
                <p className="font-mono-tabular text-xs font-bold text-[#4F311C]">
                  Capacidade · {activeAmbiente.capacity}
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-extrabold">
                  {activeAmbiente.name}
                </h3>
                <p className="text-sm text-[#3A3128] leading-relaxed">{activeAmbiente.description}</p>

                <ul className="space-y-1.5 pt-2 border-t-2 border-[#161310]/15 text-xs sm:text-sm text-[#161310]">
                  {activeAmbiente.highlights.map((item) => (
                    <li key={item} className="flex items-center gap-2 font-medium">
                      <Check className="w-4 h-4 text-[#4F311C] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <p className="text-xs text-[#4F311C] italic pt-1">{activeAmbiente.vibe}</p>

                <div className="pt-2">
                  <button
                    type="button"
                    onClick={() => openCheckTable(activeAmbiente.id)}
                    className="w-full ink-btn-primary py-3 text-sm font-bold inline-flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>Conferir Mesa neste Ambiente</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* 06 — DIFERENCIAIS & MICROLOTES */}
        <section id="diferenciais" className="bg-[#FAF5E8] border-y-2 border-[#161310] py-16 sm:py-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-8 space-y-14">
            <AnimatedSectionTitle
              kicker="Nossos Diferenciais"
              title="Do campo à xícara com rigor artesanal."
              className="max-w-2xl"
            />

            {/* 4 Numbered Vintage Editorial Blocks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {DIFERENCIAIS.map((item, idx) => {
                const IconComp = HIGHLIGHT_ICONS[idx % HIGHLIGHT_ICONS.length];
                return (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 'some' }}
                    transition={{ type: 'spring', stiffness: 300, damping: 24, delay: idx * 0.06 }}
                    whileHover={{ y: -3 }}
                    className="bg-[#FFFDF6] ink-box-sm p-6 flex items-start gap-5"
                  >
                    <div className="w-12 h-12 border-2 border-[#161310] bg-[#EDE2C8] flex items-center justify-center shrink-0">
                      <IconComp className="w-5 h-5 text-[#161310]" />
                    </div>
                    <div className="space-y-1.5">
                      <p className="font-mono-tabular text-xs font-bold text-[#4F311C]">
                        {item.number}. {item.subtitle}
                      </p>
                      <h3 className="font-display text-xl font-extrabold">{item.title}</h3>
                      <p className="text-sm text-[#3A3128] leading-relaxed">{item.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>

            {/* Interactive Microlotes da Safra Explorer */}
            <div className="bg-[#FFFDF6] ink-box p-6 sm:p-8 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-5 space-y-3">
                <p className="text-xs font-bold uppercase tracking-wider text-[#4F311C]">
                  Microlotes da Safra Atual
                </p>
                <h3 className="font-display text-2xl font-extrabold">
                  Selecione um grão para conhecer o perfil sensorial
                </h3>
                <div className="space-y-2 pt-2">
                  {COFFEE_MICROLOTS.map((lot) => {
                    const active = lot.id === selectedMicrolotId;
                    return (
                      <button
                        key={lot.id}
                        type="button"
                        onClick={() => setSelectedMicrolotId(lot.id)}
                        className={`w-full text-left p-3.5 border-2 border-[#161310] flex items-center justify-between gap-3 cursor-pointer transition-colors ${
                          active
                            ? 'bg-[#161310] text-[#FFFDF6]'
                            : 'bg-[#FAF5E8] text-[#161310] hover:bg-[#EDE2C8]'
                        }`}
                      >
                        <div>
                          <div className="font-display font-bold text-sm">{lot.name}</div>
                          <div className="text-xs opacity-80">{lot.region}</div>
                        </div>
                        <span className="font-mono-tabular text-xs font-bold shrink-0">
                          {lot.scaScore} pts
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={selectedMicrolot.id}
                  initial={{ opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -10 }}
                  transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                  className="lg:col-span-7 border-t-2 lg:border-t-0 lg:border-l-2 border-[#161310]/20 pt-6 lg:pt-0 lg:pl-8 space-y-5"
                >
                  <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[#161310] pb-3">
                    <h4 className="font-display text-2xl font-extrabold">{selectedMicrolot.name}</h4>
                    <span className="font-mono-tabular text-sm font-bold text-[#4F311C]">
                      Pontuação SCA {selectedMicrolot.scaScore}
                    </span>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 text-xs">
                    <div>
                      <span className="block text-[#4F311C] font-semibold">Variedade</span>
                      <span className="font-bold text-sm">{selectedMicrolot.variety}</span>
                    </div>
                    <div>
                      <span className="block text-[#4F311C] font-semibold">Processo</span>
                      <span className="font-bold text-sm">{selectedMicrolot.process}</span>
                    </div>
                    <div>
                      <span className="block text-[#4F311C] font-semibold">Altitude</span>
                      <span className="font-bold text-sm font-mono-tabular">
                        {selectedMicrolot.altitude}
                      </span>
                    </div>
                    <div>
                      <span className="block text-[#4F311C] font-semibold">Torra</span>
                      <span className="font-bold text-sm">{selectedMicrolot.roastLevel}</span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-bold uppercase tracking-wider text-[#4F311C]">
                      Notas Sensoriais na Xícara
                    </span>
                    <p className="font-display italic text-lg font-bold text-[#161310]">
                      {selectedMicrolot.sensoryNotes.join(' · ')}
                    </p>
                  </div>

                  <div className="pt-1">
                    <a
                      href="#cardapio"
                      onClick={() => setActiveCategory('coffees')}
                      className="ink-btn-secondary px-5 py-2.5 text-xs font-bold inline-flex items-center gap-2"
                    >
                      <span>Provar nos Cafés Especiais</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </a>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </section>

        {/* 07 — DEPOIMENTOS (ESTILO ANÚNCIO / CARTAZ ILUSTRADO DOS ANOS 1930) */}
        <section id="depoimentos" className="max-w-7xl mx-auto px-4 sm:px-8 py-16 sm:py-20 space-y-10">
          <AnimatedSectionTitle
            kicker="Crônicas & Opiniões"
            title="O que dizem sobre nossa mesa e nossas xícaras."
            align="center"
            className="max-w-2xl"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((test, idx) => (
              <motion.article
                key={test.id}
                initial={{ opacity: 0, y: 18, rotate: idx === 1 ? 0 : idx === 0 ? -1 : 1 }}
                whileInView={{ opacity: 1, y: 0, rotate: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{ type: 'spring', stiffness: 280, damping: 22, delay: idx * 0.08 }}
                whileHover={{ y: -4 }}
                className="bg-[#FAF5E8] ink-box p-2 flex flex-col"
              >
                {/* Inner Vintage Playbill Double Frame */}
                <div className="border border-[#161310] bg-[#FFFDF6] p-5 flex-1 flex flex-col justify-between space-y-5">
                  <div className="space-y-4">
                    <div className="flex items-center justify-between border-b-2 border-[#161310] pb-2">
                      <span className="font-display italic text-xs font-bold text-[#4F311C]">
                        {test.editionLabel}
                      </span>
                      <div className="flex items-center gap-0.5 text-[#161310]" aria-label={`${test.rating} estrelas`}>
                        {Array.from({ length: test.rating }).map((_, starIdx) => (
                          <Star key={starIdx} className="w-3.5 h-3.5 fill-[#161310]" />
                        ))}
                      </div>
                    </div>

                    <blockquote className="text-sm text-[#161310] leading-relaxed font-medium">
                      “{test.comment}”
                    </blockquote>
                  </div>

                  <div className="pt-4 border-t border-[#161310]/25 flex items-center gap-3.5">
                    <CustomerPortraitArt variant={test.avatarVariant} className="w-12 h-12 shrink-0" />
                    <div className="min-w-0">
                      <h3 className="font-display font-extrabold text-sm">{test.name}</h3>
                      <p className="text-xs text-[#4F311C]">{test.role}</p>
                      <p className="text-[11px] text-[#3A3128] truncate mt-0.5">
                        Favorito: {test.favoriteItem}
                      </p>
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        {/* 08 — CTA FINAL */}
        <section className="max-w-7xl mx-auto px-4 sm:px-8 pb-16 sm:pb-20">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ type: 'spring', stiffness: 260, damping: 24 }}
            className="bg-[#161310] text-[#FFFDF6] border-2 border-[#161310] shadow-[6px_6px_0_#4F311C] p-8 sm:p-14 text-center space-y-6"
          >
            <div className="flex justify-center">
              <div className="bg-[#FAF5E8] p-2.5 border-2 border-[#FAF5E8] rounded-full animate-rubber-bob">
                <BrandBeanMark className="w-11 h-11" />
              </div>
            </div>

            <div className="space-y-4 max-w-2xl mx-auto">
              <AnimatedSectionTitle
                kicker="Visite a Coffe · Jardins, São Paulo"
                title="Sua próxima xícara inesquecível está sendo preparada."
                align="center"
                tone="dark"
              />
              <p className="text-sm sm:text-base text-[#EDE2C8] max-w-xl mx-auto leading-relaxed">
                Abertos de terça a domingo na {CAFE_INFO.address}. Venha sem pressa para um filtrado
                no balcão ou confira a disponibilidade de mesas por dia e horário antes de vir.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href="#cardapio"
                className="px-6 py-3.5 bg-[#FAF5E8] text-[#161310] border-2 border-[#FAF5E8] font-bold text-sm hover:bg-[#EDE2C8] transition-colors whitespace-nowrap"
              >
                Acessar Cardápio
              </a>
              <button
                type="button"
                onClick={() => openCheckTable('salao')}
                className="px-6 py-3.5 bg-[#4F311C] text-[#FFFDF6] border-2 border-[#FAF5E8] font-bold text-sm hover:bg-[#6B4226] transition-colors cursor-pointer whitespace-nowrap"
              >
                Conferir Disponibilidade de Mesa
              </button>
            </div>
          </motion.div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="bg-[#FAF5E8] border-t-2 border-[#161310] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-8 grid grid-cols-1 md:grid-cols-12 gap-8">
          <div className="md:col-span-4 space-y-3">
            <div className="flex items-center gap-2.5">
              <BrandBeanMark className="w-8 h-8" />
              <span className="font-display text-xl font-extrabold">Coffe</span>
            </div>
            <p className="text-xs text-[#3A3128] leading-relaxed max-w-xs">
              Cafeteria de especialidade, torrefação artesanal em pequenos lotes e bistrô de cozinha
              autoral nos Jardins.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5 text-xs text-[#3A3128]">
            <h4 className="font-display font-bold text-sm text-[#161310]">Horários &amp; Endereço</h4>
            <p className="flex items-start gap-2">
              <MapPin className="w-4 h-4 text-[#4F311C] shrink-0 mt-0.5" />
              <span>
                {CAFE_INFO.address} · {CAFE_INFO.neighborhood}
              </span>
            </p>
            <p className="flex items-start gap-2">
              <Clock className="w-4 h-4 text-[#4F311C] shrink-0 mt-0.5" />
              <span>
                {CAFE_INFO.hoursWeek}
                <br />
                {CAFE_INFO.hoursWeekend}
              </span>
            </p>
          </div>

          <div className="md:col-span-4 space-y-2.5">
            <h4 className="font-display font-bold text-sm text-[#161310]">Clube Coffe</h4>
            <p className="text-xs text-[#3A3128]">
              Receba avisos de novos microlotes sazonais e noites de degustação harmonizada.
            </p>
            <form onSubmit={handleNewsletterSubmit} className="flex gap-2">
              <input
                type="email"
                required
                aria-label="Seu melhor e-mail"
                placeholder="Seu e-mail..."
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                className="flex-1 min-w-0 px-3 py-2 bg-[#FFFDF6] border-2 border-[#161310] text-xs focus:outline-none"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#161310] text-[#FFFDF6] text-xs font-bold hover:bg-[#4F311C] transition-colors cursor-pointer shrink-0"
              >
                Inscrever
              </button>
            </form>
            {newsletterSuccess && (
              <p className="text-xs font-semibold text-[#4F311C]">
                Inscrição confirmada! Enviaremos as novidades da próxima torra.
              </p>
            )}
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-8 mt-10 pt-6 border-t border-[#161310]/20 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#3A3128]">
          <span>
            © {new Date().getFullYear()} {CAFE_INFO.brandName} — Cafeteria &amp; Bistrô Gourmet.
          </span>
          <div className="flex items-center gap-5">
            <a href="#sobre" className="hover:underline">
              Sobre
            </a>
            <a href="#cardapio" className="hover:underline">
              Cardápio
            </a>
            <a href="#ambientes" className="hover:underline">
              Ambientes
            </a>
            <button
              type="button"
              onClick={() => openCheckTable('salao')}
              className="hover:underline cursor-pointer"
            >
              Conferir Mesa
            </button>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <CheckTableModal
        isOpen={checkTableOpen}
        initialZone={checkTableZone}
        onClose={() => setCheckTableOpen(false)}
      />

      <ItemDetailModal
        item={detailItem}
        onClose={() => setDetailItem(null)}
        onCheckTableForItem={() => openCheckTable('salao')}
      />
    </div>
    </MotionConfig>
  );
}
