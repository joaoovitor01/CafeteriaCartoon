import React from 'react';
import { motion } from 'motion/react';
import { RawMenuCategory } from '../data/cafeData';

/**
 * Original 1930s Rubber Hose & Vintage Print Animated SVG Illustrations.
 * Monochromatic aged-ivory, ink-black, and subtle dark espresso accents.
 */

export const BrandBeanMark: React.FC<{ className?: string }> = ({ className = 'w-8 h-8' }) => (
  <motion.svg
    viewBox="0 0 64 64"
    fill="none"
    className={className}
    aria-hidden="true"
    whileHover={{ rotate: [-4, 6, -3, 0], scale: 1.08 }}
    transition={{ duration: 0.45, ease: 'easeInOut' }}
  >
    {/* Little rubber-hose dancing bean emblem */}
    <ellipse cx="32" cy="32" rx="18" ry="22" transform="rotate(-12 32 32)" fill="#FAF5E8" stroke="#161310" strokeWidth="3.2" />
    <path
      d="M27 12 C23 24, 39 36, 35 51"
      stroke="#4F311C"
      strokeWidth="3"
      strokeLinecap="round"
    />
    {/* Vintage pie-cut eyes with blink */}
    <g className="animate-eye-blink">
      <ellipse cx="25" cy="28" rx="3" ry="4.5" fill="#161310" />
      <path d="M25 28 L28 26 L28 30 Z" fill="#FAF5E8" />
      <ellipse cx="36" cy="26" rx="3" ry="4.5" fill="#161310" />
      <path d="M36 26 L39 24 L39 28 Z" fill="#FAF5E8" />
    </g>
    {/* Cheerful smile */}
    <path d="M24 37 Q31 43 39 35" stroke="#161310" strokeWidth="2.6" strokeLinecap="round" />
    {/* Little gloved hands */}
    <path d="M14 34 Q8 30 9 23" stroke="#161310" strokeWidth="3" strokeLinecap="round" />
    <circle cx="9" cy="21" r="4" fill="#FFFDF6" stroke="#161310" strokeWidth="2.4" />
    <path d="M49 30 Q56 26 55 19" stroke="#161310" strokeWidth="3" strokeLinecap="round" />
    <circle cx="55" cy="17" r="4" fill="#FFFDF6" stroke="#161310" strokeWidth="2.4" />
  </motion.svg>
);

export const HeroCoffeeMascotAnimated: React.FC<{
  onCelebrate?: () => void;
  className?: string;
}> = ({ onCelebrate, className = 'w-full h-full' }) => (
  <motion.svg
    viewBox="0 0 360 360"
    fill="none"
    className={className}
    role="img"
    aria-label="Ilustração animada em estilo rubber hose da xícara de café sorridente da Coffe"
    onClick={onCelebrate}
    whileHover={{ scale: 1.04 }}
    whileTap={{ scaleY: 0.9, scaleX: 1.08, y: 10 }}
    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
  >
    {/* Ground shadow pulsing subtly with bounce */}
    <motion.ellipse
      cx="178"
      cy="322"
      rx="88"
      ry="15"
      fill="#161310"
      opacity="0.22"
      animate={{ scaleX: [1, 0.88, 1], opacity: [0.24, 0.14, 0.24] }}
      transition={{ duration: 2.1, repeat: Infinity, ease: 'easeInOut' }}
    />

    {/* Floating vintage coffee beans & sparkles in counter-rhythm */}
    <g stroke="#161310" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <g className="animate-musical">
        <ellipse cx="64" cy="116" rx="11" ry="15" transform="rotate(-24 64 116)" fill="#4F311C" />
        <path d="M59 104 C56 113, 68 120, 68 128" stroke="#FAF5E8" strokeWidth="2.2" />
      </g>

      <g className="animate-musical" style={{ animationDelay: '0.7s' }}>
        <ellipse cx="298" cy="108" rx="10" ry="14" transform="rotate(22 298 108)" fill="#4F311C" />
        <path d="M294 96 C298 105, 294 113, 301 120" stroke="#FAF5E8" strokeWidth="2.2" />
      </g>

      <path
        d="M72 68 L76 78 L86 82 L76 86 L72 96 L68 86 L58 82 L68 78 Z"
        fill="#EDE2C8"
        strokeWidth="2.4"
        className="animate-musical"
      />
      <path
        d="M292 214 L295 221 L302 224 L295 227 L292 234 L289 227 L282 224 L289 221 Z"
        fill="#EDE2C8"
        strokeWidth="2.2"
        className="animate-musical"
        style={{ animationDelay: '0.5s' }}
      />
    </g>

    {/* Entire Character with 1930s squash-and-stretch bounce */}
    <g className="animate-rubber-bob">
      {/* Rubber-hose legs in mid-stride */}
      <g stroke="#161310" strokeLinecap="round" strokeLinejoin="round">
        <path d="M150 232 C136 262, 126 286, 134 304" strokeWidth="16" />
        <path d="M210 232 C226 260, 232 284, 226 306" strokeWidth="16" />

        {/* Left boot */}
        <path
          d="M98 302 C98 286, 126 280, 146 288 C156 292, 160 304, 154 314 C146 320, 108 320, 98 312 Z"
          fill="#4F311C"
          strokeWidth="4.5"
        />
        <path d="M104 312 Q128 317 152 311" stroke="#161310" strokeWidth="4" />
        <path d="M108 295 Q120 289 134 292" stroke="#FAF5E8" strokeWidth="3" opacity="0.55" />

        {/* Right boot */}
        <path
          d="M210 296 C216 284, 246 284, 266 296 C276 302, 276 314, 266 318 C252 322, 214 320, 206 310 Z"
          fill="#161310"
          strokeWidth="4.5"
        />
        <path d="M236 294 Q252 296 262 303" stroke="#FAF5E8" strokeWidth="2.8" opacity="0.45" />
      </g>

      {/* Left arm tipping saucer hat */}
      <g stroke="#161310" strokeLinecap="round" strokeLinejoin="round" className="animate-arm-wave">
        <path d="M116 174 C82 172, 68 144, 78 116" strokeWidth="15" />
        <path
          d="M66 108 C58 100, 62 86, 72 86 C76 80, 86 80, 90 88 C98 88, 104 98, 96 108 L86 118 L70 116 Z"
          fill="#FFFDF6"
          strokeWidth="4"
        />
        <line x1="76" y1="98" x2="78" y2="108" strokeWidth="2.6" />
        <line x1="84" y1="98" x2="84" y2="108" strokeWidth="2.6" />
      </g>

      {/* Right arm on hip */}
      <g stroke="#161310" strokeLinecap="round" strokeLinejoin="round">
        <path d="M244 176 C278 178, 290 202, 274 222" strokeWidth="15" />
        <path
          d="M254 214 C252 204, 266 200, 274 206 C284 204, 292 212, 286 222 C292 228, 286 238, 274 236 C264 238, 252 230, 254 214 Z"
          fill="#FFFDF6"
          strokeWidth="4"
        />
        <line x1="268" y1="216" x2="274" y2="224" strokeWidth="2.6" />
        <line x1="276" y1="214" x2="281" y2="222" strokeWidth="2.6" />
      </g>

      {/* Cup Handle */}
      <path d="M238 142 C272 140, 276 196, 234 198" stroke="#161310" strokeWidth="14" strokeLinecap="round" />
      <path d="M238 142 C272 140, 276 196, 234 198" stroke="#EDE2C8" strokeWidth="6" strokeLinecap="round" />

      {/* Main Porcelain Cup Body */}
      <path
        d="M108 118 L252 118 L236 226 C232 244, 128 244, 124 226 Z"
        fill="#FFFDF6"
        stroke="#161310"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />
      <path
        d="M214 121 L248 121 L233 224 C230 234, 208 238, 194 238 C210 220, 214 168, 214 121 Z"
        fill="#EDE2C8"
      />
      <path
        d="M108 118 L252 118 L236 226 C232 244, 128 244, 124 226 Z"
        stroke="#161310"
        strokeWidth="5.5"
        strokeLinejoin="round"
      />

      {/* Rich Espresso Surface */}
      <ellipse cx="180" cy="118" rx="72" ry="15" fill="#4F311C" stroke="#161310" strokeWidth="5" />
      <path d="M138 118 Q178 111 218 118" stroke="#EDE2C8" strokeWidth="3.5" strokeLinecap="round" opacity="0.8" />

      {/* Animated Tipping Saucer Hat */}
      <g className="animate-hat-tip">
        <ellipse cx="122" cy="88" rx="44" ry="10" fill="#EDE2C8" stroke="#161310" strokeWidth="4.2" />
        <path d="M98 86 C100 66, 144 66, 146 86 Z" fill="#161310" />
        <path d="M102 84 H142" stroke="#FAF5E8" strokeWidth="2.5" />
      </g>

      {/* Curly Ink Steam Swirls */}
      <g className="animate-steam-float">
        <path d="M174 96 C164 78, 188 62, 174 42 C166 32, 178 20, 188 26" stroke="#161310" strokeWidth="4" strokeLinecap="round" />
        <path d="M210 98 C202 82, 222 68, 212 50" stroke="#4F311C" strokeWidth="3.5" strokeLinecap="round" />
      </g>

      {/* Blinking Pie-Cut Eyes */}
      <g className="animate-eye-blink">
        <ellipse cx="158" cy="166" rx="12" ry="18" fill="#161310" />
        <path d="M158 166 L170 156 L170 176 Z" fill="#FFFDF6" />
        <ellipse cx="202" cy="166" rx="12" ry="18" fill="#161310" />
        <path d="M202 166 L214 156 L214 176 Z" fill="#FFFDF6" />
      </g>

      {/* Brows, Nose & Smile */}
      <path d="M144 142 Q158 134 170 142" stroke="#161310" strokeWidth="3.6" strokeLinecap="round" />
      <path d="M190 142 Q202 134 216 142" stroke="#161310" strokeWidth="3.6" strokeLinecap="round" />
      <ellipse cx="180" cy="184" rx="6" ry="4" fill="#4F311C" stroke="#161310" strokeWidth="2.4" />
      <path d="M150 198 Q180 222 210 198" stroke="#161310" strokeWidth="4.5" strokeLinecap="round" />
      <path d="M146 195 Q150 202 155 198" stroke="#161310" strokeWidth="3" strokeLinecap="round" />
      <path d="M205 198 Q210 202 214 195" stroke="#161310" strokeWidth="3" strokeLinecap="round" />

      {/* Cheeks */}
      <circle cx="138" cy="190" r="2.2" fill="#4F311C" />
      <circle cx="144" cy="195" r="2" fill="#4F311C" />
      <circle cx="222" cy="190" r="2.2" fill="#4F311C" />
      <circle cx="216" cy="195" r="2" fill="#4F311C" />
    </g>
  </motion.svg>
);

export const AboutCarafeMascotAnimated: React.FC<{
  onCelebrate?: () => void;
  className?: string;
}> = ({ onCelebrate, className = 'w-full h-full' }) => (
  <motion.svg
    viewBox="0 0 360 360"
    fill="none"
    className={className}
    role="img"
    aria-label="Ilustração animada em estilo rubber hose da jarra de café clássica da Coffe"
    onClick={onCelebrate}
    whileHover={{ scale: 1.04 }}
    whileTap={{ scaleY: 0.9, scaleX: 1.08, y: 10 }}
    transition={{ type: 'spring', stiffness: 420, damping: 18 }}
  >
    {/* Ground shadow */}
    <motion.ellipse
      cx="180"
      cy="324"
      rx="92"
      ry="15"
      fill="#161310"
      opacity="0.2"
      animate={{ scaleX: [1, 0.9, 1], opacity: [0.22, 0.14, 0.22] }}
      transition={{ duration: 2.3, repeat: Infinity, ease: 'easeInOut' }}
    />

    {/* Floating stars & coffee beans */}
    <g stroke="#161310" strokeLinecap="round" strokeLinejoin="round">
      <g className="animate-musical">
        <ellipse cx="70" cy="210" rx="9" ry="13" transform="rotate(-18 70 210)" fill="#4F311C" strokeWidth="2.8" />
        <path d="M67 199 C64 207, 73 214, 73 221" stroke="#FAF5E8" strokeWidth="2" />
      </g>
      <g className="animate-musical" style={{ animationDelay: '0.6s' }}>
        <ellipse cx="294" cy="100" rx="10" ry="14" transform="rotate(24 294 100)" fill="#4F311C" strokeWidth="2.8" />
        <path d="M291 89 C294 97, 290 105, 297 111" stroke="#FAF5E8" strokeWidth="2" />
      </g>
      <path
        d="M74 84 L77 92 L85 95 L77 98 L74 106 L71 98 L63 95 L71 92 Z"
        fill="#EDE2C8"
        strokeWidth="2.2"
        className="animate-musical"
        style={{ animationDelay: '0.3s' }}
      />
    </g>

    <g className="animate-rubber-walk">
      {/* Rubber-hose legs & boots */}
      <g stroke="#161310" strokeLinecap="round" strokeLinejoin="round">
        <path d="M156 244 C146 270, 146 288, 138 306" strokeWidth="15" />
        <path d="M204 244 C214 270, 218 288, 224 306" strokeWidth="15" />

        <path
          d="M104 306 C104 290, 134 286, 152 296 C158 302, 158 314, 148 318 C134 322, 108 320, 104 306 Z"
          fill="#4F311C"
          strokeWidth="4.5"
        />
        <path d="M114 297 Q128 292 140 296" stroke="#FAF5E8" strokeWidth="2.8" opacity="0.55" />

        <path
          d="M210 302 C214 288, 244 286, 262 298 C270 304, 268 316, 256 320 C242 322, 214 318, 210 302 Z"
          fill="#161310"
          strokeWidth="4.5"
        />
        <path d="M234 295 Q248 297 256 303" stroke="#FAF5E8" strokeWidth="2.6" opacity="0.45" />
      </g>

      {/* Left welcoming waving arm */}
      <g stroke="#161310" strokeLinecap="round" strokeLinejoin="round" className="animate-arm-wave">
        <path d="M112 164 C78 156, 58 136, 58 112" strokeWidth="15" />
        <path
          d="M42 106 C32 98, 36 86, 46 88 C48 78, 60 78, 64 88 C70 80, 82 84, 78 96 C86 98, 86 110, 74 114 L56 118 Z"
          fill="#FFFDF6"
          strokeWidth="4"
        />
        <line x1="54" y1="96" x2="58" y2="108" strokeWidth="2.5" />
        <line x1="64" y1="96" x2="66" y2="108" strokeWidth="2.5" />
      </g>

      {/* Right arm holding tiny steaming espresso cup */}
      <g stroke="#161310" strokeLinecap="round" strokeLinejoin="round">
        <path d="M248 168 C282 174, 294 196, 286 216" strokeWidth="15" />
        <ellipse cx="298" cy="214" rx="22" ry="6" fill="#EDE2C8" strokeWidth="3.2" />
        <path d="M284 192 H312 L308 212 H288 Z" fill="#FFFDF6" strokeWidth="3.2" />
        <path d="M298 184 C294 176, 304 170, 298 162" stroke="#4F311C" strokeWidth="2.6" className="animate-steam-float" />
        <circle cx="284" cy="220" r="14" fill="#FFFDF6" strokeWidth="4" />
        <line x1="278" y1="216" x2="284" y2="224" strokeWidth="2.4" />
      </g>

      {/* Carafe pouring handle */}
      <path d="M214 78 C248 72, 266 94, 256 130 C252 142, 238 144, 236 132" stroke="#161310" strokeWidth="12" strokeLinecap="round" />
      <path d="M214 78 C248 72, 266 94, 256 130 C252 142, 238 144, 236 132" stroke="#4F311C" strokeWidth="5" strokeLinecap="round" />

      {/* Glass Carafe Globe Body */}
      <circle cx="180" cy="174" r="74" fill="#FFFDF6" stroke="#161310" strokeWidth="5.5" />
      <path
        d="M110 162 C136 170, 224 170, 250 162 C256 206, 226 246, 180 246 C134 246, 104 206, 110 162 Z"
        fill="#161310"
      />
      <path d="M110 162 Q180 174 250 162" stroke="#4F311C" strokeWidth="5" strokeLinecap="round" />
      <path d="M222 126 C236 144, 240 194, 222 218" stroke="#FAF5E8" strokeWidth="9" strokeLinecap="round" opacity="0.88" />
      <circle cx="180" cy="174" r="74" stroke="#161310" strokeWidth="5.5" />

      {/* Collar & Spout */}
      <rect x="148" y="88" width="64" height="22" rx="6" fill="#EDE2C8" stroke="#161310" strokeWidth="4.5" />
      <path
        d="M138 70 L216 70 C222 70, 222 86, 210 88 L150 88 C138 86, 130 78, 138 70 Z"
        fill="#FAF5E8"
        stroke="#161310"
        strokeWidth="4.5"
        strokeLinejoin="round"
      />

      {/* Bow Tie */}
      <g stroke="#161310" strokeWidth="3.2" strokeLinejoin="round">
        <path d="M164 114 L180 120 L164 126 Z" fill="#4F311C" />
        <path d="M196 114 L180 120 L196 126 Z" fill="#4F311C" />
        <circle cx="180" cy="120" r="5" fill="#EDE2C8" />
      </g>

      {/* Blinking Eyes */}
      <g className="animate-eye-blink">
        <ellipse cx="158" cy="176" rx="12" ry="17" fill="#FFFDF6" stroke="#161310" strokeWidth="3" />
        <ellipse cx="160" cy="178" rx="6" ry="9" fill="#161310" />
        <path d="M160 178 L166 173 L166 183 Z" fill="#FFFDF6" />

        <ellipse cx="198" cy="176" rx="12" ry="17" fill="#FFFDF6" stroke="#161310" strokeWidth="3" />
        <ellipse cx="196" cy="178" rx="6" ry="9" fill="#161310" />
        <path d="M196 178 L202 173 L202 183 Z" fill="#FFFDF6" />
      </g>

      {/* Nose & Smile */}
      <ellipse cx="178" cy="196" rx="7" ry="4.5" fill="#EDE2C8" stroke="#161310" strokeWidth="2.6" />
      <path d="M144 206 Q178 228 212 206" stroke="#FFFDF6" strokeWidth="4.5" stroke-linecap="round" />
      <circle cx="136" cy="200" r="2" fill="#EDE2C8" />
      <circle cx="142" cy="204" r="2" fill="#EDE2C8" />
      <circle cx="218" cy="200" r="2" fill="#EDE2C8" />
      <circle cx="212" cy="204" r="2" fill="#EDE2C8" />
    </g>
  </motion.svg>
);

export const VintageSunburst: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 240 240" fill="none" className={className} aria-hidden="true">
    {Array.from({ length: 18 }).map((_, idx) => {
      const angle = idx * 20;
      return (
        <line
          key={idx}
          x1="120"
          y1="14"
          x2="120"
          y2={idx % 2 === 0 ? '38' : '28'}
          stroke="#161310"
          strokeWidth={idx % 2 === 0 ? '2.4' : '1.4'}
          strokeLinecap="round"
          transform={`rotate(${angle} 120 120)`}
          opacity={idx % 2 === 0 ? '0.45' : '0.25'}
        />
      );
    })}
    <circle cx="120" cy="120" r="88" stroke="#161310" strokeWidth="1.5" strokeDasharray="5 5" opacity="0.35" />
  </svg>
);

export const CartoonSteamPuffs: React.FC<{ className?: string }> = ({ className = '' }) => (
  <svg viewBox="0 0 120 64" fill="none" className={className} aria-hidden="true">
    <path
      d="M28 54 C20 44, 34 34, 26 22 C21 15, 29 8, 34 10"
      stroke="#161310"
      strokeWidth="3"
      strokeLinecap="round"
    />
    <path
      d="M60 56 C50 42, 68 30, 58 16 C54 10, 62 4, 67 8"
      stroke="#4F311C"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
    <path
      d="M90 52 C82 40, 96 32, 88 20 C85 15, 92 10, 96 13"
      stroke="#161310"
      strokeWidth="2.8"
      strokeLinecap="round"
    />
    <g className="animate-musical">
      <circle cx="105" cy="18" r="3.5" fill="#161310" />
      <path d="M108.5 18 V6 L116 8" stroke="#161310" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
    </g>
  </svg>
);

export const VintageSectionDivider: React.FC<{ label?: string }> = ({ label }) => (
  <div className="flex items-center justify-center gap-4 my-2 select-none" aria-hidden="true">
    <div className="h-[2px] flex-1 bg-[#161310]/25" />
    <div className="flex items-center gap-2.5 text-[#161310]">
      <svg viewBox="0 0 24 24" className="w-4 h-4 animate-sunburst" fill="currentColor">
        <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" />
      </svg>
      {label && (
        <span className="font-display italic text-xs tracking-wider text-[#4F311C]">{label}</span>
      )}
      <svg viewBox="0 0 24 24" className="w-4 h-4 animate-sunburst" fill="currentColor">
        <path d="M12 2 L14.4 9.6 L22 12 L14.4 14.4 L12 22 L9.6 14.4 L2 12 L9.6 9.6 Z" />
      </svg>
    </div>
    <div className="h-[2px] flex-1 bg-[#161310]/25" />
  </div>
);

export const MenuItemIllustration: React.FC<{
  category: RawMenuCategory;
  itemId: string;
  className?: string;
}> = ({ category, itemId, className = 'w-full h-full' }) => {
  if (category === 'coffees') {
    const isFrenchOrAero = itemId.includes('french') || itemId.includes('aeropress');
    return (
      <svg viewBox="0 0 220 150" fill="none" className={className} aria-hidden="true">
        <ellipse cx="110" cy="134" rx="54" ry="8" fill="#161310" opacity="0.16" />
        <g className="group-hover:animate-rubber-bob">
          <path d="M94 108 Q86 122 88 130" stroke="#161310" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="83" cy="131" rx="11" ry="6" fill="#4F311C" stroke="#161310" strokeWidth="2.5" />
          <path d="M126 108 Q134 122 132 130" stroke="#161310" strokeWidth="6" strokeLinecap="round" />
          <ellipse cx="137" cy="131" rx="11" ry="6" fill="#4F311C" stroke="#161310" strokeWidth="2.5" />

          <path d="M76 76 Q52 68 50 48" stroke="#161310" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="49" cy="43" r="9" fill="#FFFDF6" stroke="#161310" strokeWidth="2.5" />
          <path d="M144 76 Q168 82 166 96" stroke="#161310" strokeWidth="5.5" strokeLinecap="round" />
          <circle cx="164" cy="98" r="8.5" fill="#FFFDF6" stroke="#161310" strokeWidth="2.5" />

          {isFrenchOrAero ? (
            <>
              <rect x="74" y="42" width="72" height="68" rx="12" fill="#FAF5E8" stroke="#161310" strokeWidth="3.2" />
              <rect x="77" y="64" width="66" height="43" rx="8" fill="#4F311C" />
              <rect x="70" y="34" width="80" height="10" rx="4" fill="#161310" />
              <line x1="110" y1="20" x2="110" y2="34" stroke="#161310" strokeWidth="3.5" />
              <circle cx="110" cy="17" r="6" fill="#EDE2C8" stroke="#161310" strokeWidth="2.8" />
              <g className="animate-eye-blink">
                <ellipse cx="97" cy="80" rx="5.5" ry="7.5" fill="#FFFDF6" />
                <ellipse cx="98" cy="80" rx="2.5" ry="4" fill="#161310" />
                <ellipse cx="123" cy="80" rx="5.5" ry="7.5" fill="#FFFDF6" />
                <ellipse cx="122" cy="80" rx="2.5" ry="4" fill="#161310" />
              </g>
              <path d="M98 94 Q110 103 122 94" stroke="#FFFDF6" strokeWidth="2.8" strokeLinecap="round" />
            </>
          ) : (
            <>
              <path
                d="M72 50 H148 L138 104 C136 112 84 112 82 104 Z"
                fill="#FFFDF6"
                stroke="#161310"
                strokeWidth="3.4"
                strokeLinejoin="round"
              />
              <path d="M146 60 C162 60, 162 86, 142 86" stroke="#161310" strokeWidth="4" strokeLinecap="round" />
              <ellipse cx="110" cy="50" rx="38" ry="7" fill="#4F311C" stroke="#161310" strokeWidth="3" />
              <g className="animate-eye-blink">
                <ellipse cx="98" cy="76" rx="5.5" ry="8" fill="#161310" />
                <path d="M98 76 L104 72 L104 80 Z" fill="#FFFDF6" />
                <ellipse cx="122" cy="76" rx="5.5" ry="8" fill="#161310" />
                <path d="M122 76 L128 72 L128 80 Z" fill="#FFFDF6" />
              </g>
              <path d="M96 92 Q110 101 124 92" stroke="#161310" strokeWidth="2.8" strokeLinecap="round" />
              <g className="animate-steam-float">
                <path d="M96 36 C90 27, 102 20, 96 12" stroke="#161310" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M122 36 C116 26, 128 19, 122 10" stroke="#4F311C" strokeWidth="2.5" strokeLinecap="round" />
              </g>
            </>
          )}
        </g>
      </svg>
    );
  }

  if (category === 'cappuccinos') {
    return (
      <svg viewBox="0 0 220 150" fill="none" className={className} aria-hidden="true">
        <ellipse cx="110" cy="134" rx="58" ry="8" fill="#161310" opacity="0.16" />
        <g className="group-hover:animate-rubber-bob">
          <ellipse cx="110" cy="116" rx="54" ry="10" fill="#EDE2C8" stroke="#161310" strokeWidth="3" />
          <path d="M72 82 Q48 76 48 56" stroke="#161310" strokeWidth="5.2" strokeLinecap="round" />
          <circle cx="48" cy="52" r="8.5" fill="#FFFDF6" stroke="#161310" strokeWidth="2.5" />
          <path d="M148 82 Q172 74 170 54" stroke="#161310" strokeWidth="5.2" strokeLinecap="round" />
          <circle cx="170" cy="50" r="8.5" fill="#FFFDF6" stroke="#161310" strokeWidth="2.5" />

          <path
            d="M68 58 H152 C152 96, 134 114, 110 114 C86 114, 68 96, 68 58 Z"
            fill="#FFFDF6"
            stroke="#161310"
            strokeWidth="3.2"
          />
          <path
            d="M66 58 C66 42, 86 38, 94 44 C100 30, 124 30, 128 44 C138 38, 154 44, 154 58 Z"
            fill="#FAF5E8"
            stroke="#161310"
            strokeWidth="3"
            strokeLinejoin="round"
          />
          <circle cx="96" cy="46" r="1.8" fill="#4F311C" />
          <circle cx="112" cy="40" r="2" fill="#4F311C" />
          <circle cx="124" cy="47" r="1.8" fill="#4F311C" />
          <g className="animate-eye-blink">
            <ellipse cx="97" cy="78" rx="5" ry="7.5" fill="#161310" />
            <path d="M97 78 L102 74 L102 82 Z" fill="#FFFDF6" />
            <ellipse cx="123" cy="78" rx="5" ry="7.5" fill="#161310" />
            <path d="M123 78 L128 74 L128 82 Z" fill="#FFFDF6" />
          </g>
          <path d="M94 94 Q102 88 110 93 Q118 88 126 94" stroke="#4F311C" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M101 99 Q110 105 119 99" stroke="#161310" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (category === 'drinks') {
    return (
      <svg viewBox="0 0 220 150" fill="none" className={className} aria-hidden="true">
        <ellipse cx="110" cy="135" rx="48" ry="8" fill="#161310" opacity="0.16" />
        <g className="group-hover:animate-rubber-walk">
          <path d="M96 112 Q86 124 88 132" stroke="#161310" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="83" cy="133" rx="10" ry="5.5" fill="#161310" />
          <path d="M124 112 Q134 124 132 132" stroke="#161310" strokeWidth="5.5" strokeLinecap="round" />
          <ellipse cx="137" cy="133" rx="10" ry="5.5" fill="#161310" />
          <path d="M122 44 L134 16 L152 14" stroke="#161310" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
          <path
            d="M78 44 H142 L134 112 H86 Z"
            fill="#FAF5E8"
            stroke="#161310"
            strokeWidth="3.2"
            strokeLinejoin="round"
          />
          <path d="M82 66 H138 L133 109 H87 Z" fill="#4F311C" opacity="0.88" />
          <rect x="90" y="52" width="14" height="14" rx="3" transform="rotate(-10 90 52)" fill="#FFFDF6" stroke="#161310" strokeWidth="2.2" />
          <circle cx="142" cy="44" r="11" fill="#EDE2C8" stroke="#161310" strokeWidth="2.6" />
          <g className="animate-eye-blink">
            <ellipse cx="99" cy="84" rx="5" ry="7" fill="#FFFDF6" />
            <ellipse cx="100" cy="84" rx="2.3" ry="3.8" fill="#161310" />
            <ellipse cx="121" cy="84" rx="5" ry="7" fill="#FFFDF6" />
            <ellipse cx="120" cy="84" rx="2.3" ry="3.8" fill="#161310" />
          </g>
          <path d="M100 97 Q110 105 120 97" stroke="#FFFDF6" strokeWidth="2.6" strokeLinecap="round" />
        </g>
        <g className="animate-bubble-rise">
          <circle cx="72" cy="36" r="3" stroke="#161310" strokeWidth="2" />
          <circle cx="84" cy="24" r="4" stroke="#161310" strokeWidth="2" />
        </g>
      </svg>
    );
  }

  if (category === 'bruschettas') {
    return (
      <svg viewBox="0 0 220 150" fill="none" className={className} aria-hidden="true">
        <ellipse cx="110" cy="133" rx="64" ry="8" fill="#161310" opacity="0.16" />
        <g className="group-hover:animate-rubber-bob">
          <ellipse cx="110" cy="116" rx="68" ry="12" fill="#FFFDF6" stroke="#161310" strokeWidth="3" />
          <path d="M62 84 Q42 74 44 54" stroke="#161310" strokeWidth="5" strokeLinecap="round" />
          <circle cx="44" cy="50" r="8" fill="#FFFDF6" stroke="#161310" strokeWidth="2.4" />
          <path d="M158 84 Q178 74 176 54" stroke="#161310" strokeWidth="5" strokeLinecap="round" />
          <circle cx="176" cy="50" r="8" fill="#FFFDF6" stroke="#161310" strokeWidth="2.4" />
          <path
            d="M64 78 C64 52, 84 42, 110 42 C136 42, 156 52, 156 78 C156 98, 146 110, 110 110 C74 110, 64 98, 64 78 Z"
            fill="#EDE2C8"
            stroke="#161310"
            strokeWidth="3.2"
          />
          <ellipse cx="92" cy="58" rx="14" ry="8" fill="#4F311C" stroke="#161310" strokeWidth="2.2" />
          <ellipse cx="128" cy="56" rx="13" ry="8" fill="#FAF5E8" stroke="#161310" strokeWidth="2.2" />
          <path d="M106 46 Q112 34 122 38 Q114 50 106 46 Z" fill="#161310" />
          <g className="animate-eye-blink">
            <ellipse cx="97" cy="82" rx="5" ry="7.2" fill="#161310" />
            <path d="M97 82 L102 78 L102 86 Z" fill="#FFFDF6" />
            <ellipse cx="123" cy="82" rx="5" ry="7.2" fill="#161310" />
            <path d="M123 82 L128 78 L128 86 Z" fill="#FFFDF6" />
          </g>
          <path d="M99 97 Q110 104 121 97" stroke="#161310" strokeWidth="2.8" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (category === 'meats') {
    return (
      <svg viewBox="0 0 220 150" fill="none" className={className} aria-hidden="true">
        <ellipse cx="110" cy="134" rx="68" ry="8" fill="#161310" opacity="0.16" />
        <g className="group-hover:animate-rubber-bob">
          <ellipse cx="110" cy="116" rx="70" ry="13" fill="#FFFDF6" stroke="#161310" strokeWidth="3.2" />
          <path
            d="M54 108 C54 60, 82 42, 110 42 C138 42, 166 60, 166 108 Z"
            fill="#EDE2C8"
            stroke="#161310"
            strokeWidth="3.2"
          />
          <circle cx="110" cy="34" r="8" fill="#4F311C" stroke="#161310" strokeWidth="3" />
          <path d="M72 68 Q84 54 102 52" stroke="#FFFDF6" strokeWidth="4" strokeLinecap="round" />
          <g className="animate-eye-blink">
            <ellipse cx="96" cy="80" rx="5.5" ry="7.5" fill="#161310" />
            <path d="M96 80 L101 76 L101 84 Z" fill="#FFFDF6" />
            <ellipse cx="124" cy="80" rx="5.5" ry="7.5" fill="#161310" />
            <path d="M124 80 L129 76 L129 84 Z" fill="#FFFDF6" />
          </g>
          <path d="M98 95 Q110 103 122 95" stroke="#161310" strokeWidth="2.8" strokeLinecap="round" />
          <line x1="42" y1="44" x2="42" y2="96" stroke="#161310" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M36 44 V56 M42 44 V56 M48 44 V56 M36 56 H48" stroke="#161310" strokeWidth="2.4" strokeLinecap="round" />
          <circle cx="44" cy="88" r="8" fill="#FFFDF6" stroke="#161310" strokeWidth="2.4" />
          <path d="M178 44 C184 56, 184 72, 178 78 V96" stroke="#161310" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="176" cy="88" r="8" fill="#FFFDF6" stroke="#161310" strokeWidth="2.4" />
        </g>
      </svg>
    );
  }

  const isCroissant = itemId.includes('croissant');
  return (
    <svg viewBox="0 0 220 150" fill="none" className={className} aria-hidden="true">
      <ellipse cx="110" cy="134" rx="60" ry="8" fill="#161310" opacity="0.16" />
      <g className="group-hover:animate-rubber-bob">
        <ellipse cx="110" cy="118" rx="62" ry="11" fill="#FFFDF6" stroke="#161310" strokeWidth="3" />
        {isCroissant ? (
          <>
            <path
              d="M52 94 C52 56, 84 42, 110 42 C136 42, 168 56, 168 94 C168 106, 152 108, 144 98 C130 106, 90 106, 76 98 C68 108, 52 106, 52 94 Z"
              fill="#EDE2C8"
              stroke="#161310"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M84 48 Q78 76 84 100" stroke="#4F311C" strokeWidth="2.6" strokeLinecap="round" />
            <path d="M136 48 Q142 76 136 100" stroke="#4F311C" strokeWidth="2.6" strokeLinecap="round" />
            <g className="animate-eye-blink">
              <ellipse cx="99" cy="72" rx="4.8" ry="7" fill="#161310" />
              <path d="M99 72 L104 68 L104 76 Z" fill="#FFFDF6" />
              <ellipse cx="121" cy="72" rx="4.8" ry="7" fill="#161310" />
              <path d="M121 72 L126 68 L126 76 Z" fill="#FFFDF6" />
            </g>
            <path d="M101 87 Q110 94 119 87" stroke="#161310" strokeWidth="2.6" strokeLinecap="round" />
          </>
        ) : (
          <>
            <path
              d="M62 66 L156 50 L156 110 L62 110 Z"
              fill="#FAF5E8"
              stroke="#161310"
              strokeWidth="3.2"
              strokeLinejoin="round"
            />
            <path d="M62 66 L156 50 L156 60 L62 75 Z" fill="#4F311C" />
            <line x1="62" y1="90" x2="156" y2="82" stroke="#4F311C" strokeWidth="4" />
            <circle cx="118" cy="46" r="10" fill="#FFFDF6" stroke="#161310" strokeWidth="2.6" />
            <g className="animate-eye-blink">
              <ellipse cx="96" cy="84" rx="4.8" ry="7" fill="#161310" />
              <path d="M96 84 L101 80 L101 88 Z" fill="#FFFDF6" />
              <ellipse cx="120" cy="82" rx="4.8" ry="7" fill="#161310" />
              <path d="M120 82 L125 78 L125 86 Z" fill="#FFFDF6" />
            </g>
            <path d="M98 98 Q108 105 118 97" stroke="#161310" strokeWidth="2.6" strokeLinecap="round" />
          </>
        )}
      </g>
    </svg>
  );
};

export const AmbienteIllustration: React.FC<{
  zone: 'salao' | 'varanda' | 'barista' | 'lounge';
  className?: string;
}> = ({ zone, className = 'w-full h-full' }) => {
  if (zone === 'salao') {
    return (
      <svg viewBox="0 0 420 260" fill="none" className={className} aria-hidden="true">
        <rect width="420" height="260" fill="#FAF5E8" />
        <path d="M40 200 V80 C40 44 120 44 120 80 V200 Z" fill="#EDE2C8" stroke="#161310" strokeWidth="3" />
        <path d="M300 200 V80 C300 44 380 44 380 80 V200 Z" fill="#EDE2C8" stroke="#161310" strokeWidth="3" />
        <line x1="80" y1="53" x2="80" y2="200" stroke="#161310" strokeWidth="2" />
        <line x1="340" y1="53" x2="340" y2="200" stroke="#161310" strokeWidth="2" />
        {/* Swaying pendant lamps */}
        <g className="animate-lamp-sway">
          <line x1="170" y1="0" x2="170" y2="48" stroke="#161310" strokeWidth="2.5" />
          <path d="M148 64 C148 46 192 46 192 64 Z" fill="#4F311C" stroke="#161310" strokeWidth="2.8" />
        </g>
        <g className="animate-lamp-sway" style={{ animationDelay: '0.8s' }}>
          <line x1="250" y1="0" x2="250" y2="48" stroke="#161310" strokeWidth="2.5" />
          <path d="M228 64 C228 46 272 46 272 64 Z" fill="#4F311C" stroke="#161310" strokeWidth="2.8" />
        </g>
        <line x1="16" y1="210" x2="404" y2="210" stroke="#161310" strokeWidth="3" />
        <path d="M110 210 V162 C110 150 144 150 144 162 V210" fill="#4F311C" stroke="#161310" strokeWidth="3" />
        <path d="M276 210 V162 C276 150 310 150 310 162 V210" fill="#4F311C" stroke="#161310" strokeWidth="3" />
        <rect x="166" y="164" width="88" height="10" rx="3" fill="#EDE2C8" stroke="#161310" strokeWidth="3" />
        <line x1="210" y1="174" x2="210" y2="210" stroke="#161310" strokeWidth="4" />
        <path d="M188 210 H232" stroke="#161310" strokeWidth="4" strokeLinecap="round" />
        {/* Singing cartoon teapot bobbing */}
        <g className="animate-rubber-bob">
          <circle cx="210" cy="146" r="14" fill="#FFFDF6" stroke="#161310" strokeWidth="2.8" />
          <path d="M196 146 Q184 140 186 132" stroke="#161310" strokeWidth="2.8" strokeLinecap="round" />
          <ellipse cx="206" cy="144" rx="2.2" ry="3.5" fill="#161310" />
          <ellipse cx="215" cy="144" rx="2.2" ry="3.5" fill="#161310" />
          <path d="M206 152 Q210 156 215 152" stroke="#161310" strokeWidth="2" strokeLinecap="round" />
        </g>
        <g className="animate-musical">
          <circle cx="234" cy="116" r="3" fill="#161310" />
          <path d="M237 116 V104 L246 106" stroke="#161310" strokeWidth="2.2" />
        </g>
      </svg>
    );
  }

  if (zone === 'varanda') {
    return (
      <svg viewBox="0 0 420 260" fill="none" className={className} aria-hidden="true">
        <rect width="420" height="260" fill="#FAF5E8" />
        <rect x="20" y="24" width="380" height="14" fill="#4F311C" stroke="#161310" strokeWidth="3" />
        <line x1="48" y1="38" x2="48" y2="220" stroke="#161310" strokeWidth="5" />
        <line x1="372" y1="38" x2="372" y2="220" stroke="#161310" strokeWidth="5" />
        {/* Swaying botanical vines */}
        <g className="animate-lamp-sway">
          <path d="M90 38 Q84 74 96 96" stroke="#161310" strokeWidth="2.5" />
          <ellipse cx="86" cy="64" rx="8" ry="5" fill="#EDE2C8" stroke="#161310" strokeWidth="2" />
          <ellipse cx="98" cy="82" rx="8" ry="5" fill="#EDE2C8" stroke="#161310" strokeWidth="2" />
        </g>
        <g className="animate-lamp-sway" style={{ animationDelay: '0.6s' }}>
          <path d="M320 38 Q330 72 316 102" stroke="#161310" strokeWidth="2.5" />
          <ellipse cx="328" cy="66" rx="8" ry="5" fill="#EDE2C8" stroke="#161310" strokeWidth="2" />
        </g>
        {/* Cheerful bobbing sun */}
        <g className="animate-rubber-bob">
          <circle cx="210" cy="78" r="24" fill="#EDE2C8" stroke="#161310" strokeWidth="3" />
          <g className="animate-eye-blink">
            <ellipse cx="203" cy="76" rx="2.5" ry="4" fill="#161310" />
            <ellipse cx="217" cy="76" rx="2.5" ry="4" fill="#161310" />
          </g>
          <path d="M203 86 Q210 92 217 86" stroke="#161310" strokeWidth="2.2" strokeLinecap="round" />
        </g>
        <line x1="20" y1="220" x2="400" y2="220" stroke="#161310" strokeWidth="3" />
        <rect x="160" y="168" width="100" height="10" rx="3" fill="#FFFDF6" stroke="#161310" strokeWidth="3" />
        <line x1="210" y1="178" x2="210" y2="220" stroke="#161310" strokeWidth="4" />
        <path d="M84 188 H114 L108 220 H90 Z" fill="#4F311C" stroke="#161310" strokeWidth="2.8" />
        <circle cx="99" cy="176" r="14" fill="#EDE2C8" stroke="#161310" strokeWidth="2.5" />
        <path d="M306 188 H336 L330 220 H312 Z" fill="#4F311C" stroke="#161310" strokeWidth="2.8" />
        <circle cx="321" cy="176" r="14" fill="#EDE2C8" stroke="#161310" strokeWidth="2.5" />
      </svg>
    );
  }

  if (zone === 'barista') {
    return (
      <svg viewBox="0 0 420 260" fill="none" className={className} aria-hidden="true">
        <rect width="420" height="260" fill="#FAF5E8" />
        <rect x="34" y="150" width="352" height="70" fill="#EDE2C8" stroke="#161310" strokeWidth="3.2" />
        <rect x="26" y="140" width="368" height="14" rx="2" fill="#FFFDF6" stroke="#161310" strokeWidth="3" />
        <rect x="74" y="76" width="110" height="64" rx="8" fill="#161310" />
        <rect x="86" y="88" width="86" height="22" rx="4" fill="#EDE2C8" />
        <circle cx="106" cy="99" r="5" fill="#4F311C" />
        <circle cx="152" cy="99" r="5" fill="#4F311C" />
        <rect x="114" y="122" width="30" height="18" rx="3" fill="#FFFDF6" />
        {/* Steam above espresso machine */}
        <g className="animate-steam-float">
          <path d="M110 68 C104 56, 118 46, 112 34" stroke="#4F311C" strokeWidth="3" strokeLinecap="round" />
          <path d="M144 68 C138 56, 152 46, 146 34" stroke="#161310" strokeWidth="3" strokeLinecap="round" />
        </g>
        <path d="M250 140 V88 H298" stroke="#161310" strokeWidth="4" strokeLinecap="round" />
        <path d="M274 96 L298 96 L290 116 H282 Z" fill="#FFFDF6" stroke="#161310" strokeWidth="2.5" />
        <circle cx="286" cy="128" r="12" fill="#4F311C" stroke="#161310" strokeWidth="2.5" />
        {/* Nodding Barista Cup Character */}
        <g className="animate-rubber-bob">
          <circle cx="338" cy="116" r="20" fill="#FFFDF6" stroke="#161310" strokeWidth="3" />
          <g className="animate-eye-blink">
            <ellipse cx="332" cy="114" rx="2.5" ry="4" fill="#161310" />
            <ellipse cx="344" cy="114" rx="2.5" ry="4" fill="#161310" />
          </g>
          <path d="M331 124 Q338 130 345 124" stroke="#161310" strokeWidth="2.4" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 420 260" fill="none" className={className} aria-hidden="true">
      <rect width="420" height="260" fill="#FAF5E8" />
      <rect x="34" y="34" width="110" height="186" fill="#EDE2C8" stroke="#161310" strokeWidth="3" />
      <line x1="34" y1="90" x2="144" y2="90" stroke="#161310" strokeWidth="2.8" />
      <line x1="34" y1="148" x2="144" y2="148" stroke="#161310" strokeWidth="2.8" />
      <rect x="48" y="48" width="14" height="42" fill="#4F311C" stroke="#161310" strokeWidth="2" />
      <rect x="66" y="54" width="12" height="36" fill="#161310" />
      <rect x="82" y="44" width="16" height="46" fill="#FFFDF6" stroke="#161310" strokeWidth="2" />
      <rect x="176" y="156" width="210" height="12" fill="#4F311C" stroke="#161310" strokeWidth="3" />
      <line x1="196" y1="168" x2="196" y2="220" stroke="#161310" strokeWidth="4" />
      <line x1="366" y1="168" x2="366" y2="220" stroke="#161310" strokeWidth="4" />
      <path d="M340 156 V104 H316" stroke="#161310" strokeWidth="3.5" strokeLinecap="round" />
      <path d="M294 114 C294 96 334 96 334 114 Z" fill="#161310" />
      <rect x="208" y="142" width="66" height="14" rx="2" fill="#FFFDF6" stroke="#161310" strokeWidth="2.5" />
      <rect x="286" y="128" width="26" height="28" rx="4" fill="#FFFDF6" stroke="#161310" strokeWidth="2.5" />
      <path d="M299 120 C294 110 304 102 299 94" stroke="#4F311C" strokeWidth="2.5" strokeLinecap="round" className="animate-steam-float" />
    </svg>
  );
};

export const CustomerPortraitArt: React.FC<{
  variant: 'helena' | 'lucas' | 'camila';
  className?: string;
}> = ({ variant, className = 'w-14 h-14' }) => (
  <svg viewBox="0 0 80 80" fill="none" className={className} aria-hidden="true">
    <circle cx="40" cy="40" r="37" fill="#EDE2C8" stroke="#161310" strokeWidth="3" />
    <circle cx="40" cy="41" r="18" fill="#FFFDF6" stroke="#161310" strokeWidth="2.8" />
    {variant === 'helena' && (
      <>
        <path d="M20 38 C20 18 60 18 60 38 C52 28 28 28 20 38 Z" fill="#161310" />
        <circle cx="21" cy="44" r="6" fill="#161310" />
        <circle cx="59" cy="44" r="6" fill="#161310" />
      </>
    )}
    {variant === 'lucas' && (
      <>
        <path d="M22 36 C24 18 56 18 58 34 C46 24 30 28 22 36 Z" fill="#4F311C" />
        <circle cx="34" cy="40" r="5.5" stroke="#161310" strokeWidth="2" />
        <circle cx="46" cy="40" r="5.5" stroke="#161310" strokeWidth="2" />
        <line x1="39.5" y1="40" x2="40.5" y2="40" stroke="#161310" strokeWidth="2" />
      </>
    )}
    {variant === 'camila' && (
      <>
        <circle cx="40" cy="18" r="8" fill="#161310" />
        <path d="M22 36 C24 20 56 20 58 36 C48 26 32 26 22 36 Z" fill="#161310" />
      </>
    )}
    <g className="animate-eye-blink">
      <ellipse cx="34" cy="40" rx="2.2" ry="3.2" fill="#161310" />
      <ellipse cx="46" cy="40" rx="2.2" ry="3.2" fill="#161310" />
    </g>
    <path d="M33 49 Q40 54 47 49" stroke="#161310" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
);
