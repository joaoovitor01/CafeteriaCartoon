import React from 'react';
import { motion } from 'motion/react';

interface AnimatedSectionTitleProps {
  kicker: string;
  title: string;
  align?: 'left' | 'center';
  tone?: 'light' | 'dark';
  className?: string;
}

/**
 * 1930s Rubber Hose Cartoon Section Title:
 * - Animated vintage 4-point starburst beside the kicker
 * - Squash-and-stretch spring entrance on the headline
 * - Hand-inked brush underline sweep
 */
export const AnimatedSectionTitle: React.FC<AnimatedSectionTitleProps> = ({
  kicker,
  title,
  align = 'left',
  tone = 'light',
  className = '',
}) => {
  const isCenter = align === 'center';
  const isDark = tone === 'dark';

  const kickerColor = isDark ? 'text-[#EDE2C8]' : 'text-[#4F311C]';
  const titleColor = isDark ? 'text-[#FFFDF6]' : 'text-[#161310]';
  const lineColor = isDark ? 'bg-[#EDE2C8]' : 'bg-[#4F311C]';

  return (
    <div className={`space-y-2.5 ${isCenter ? 'text-center mx-auto' : ''} ${className}`}>
      <motion.div
        initial={{ opacity: 0, x: isCenter ? 0 : -12, y: isCenter ? 8 : 0 }}
        whileInView={{ opacity: 1, x: 0, y: 0 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ type: 'spring', stiffness: 340, damping: 22 }}
        className={`inline-flex items-center gap-2 ${kickerColor}`}
      >
        <svg
          viewBox="0 0 24 24"
          className="w-3.5 h-3.5 shrink-0 animate-musical"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" />
        </svg>
        <p className="text-xs font-bold uppercase tracking-wider">{kicker}</p>
        {isCenter && (
          <svg
            viewBox="0 0 24 24"
            className="w-3.5 h-3.5 shrink-0 animate-musical"
            style={{ animationDelay: '0.5s' }}
            fill="currentColor"
            aria-hidden="true"
          >
            <path d="M12 1 L14.6 9.4 L23 12 L14.6 14.6 L12 23 L9.4 14.6 L1 12 L9.4 9.4 Z" />
          </svg>
        )}
      </motion.div>

      <motion.h2
        initial={{ opacity: 0, y: 18, scaleY: 0.86, scaleX: 1.04 }}
        whileInView={{ opacity: 1, y: 0, scaleY: 1, scaleX: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ type: 'spring', stiffness: 320, damping: 16, delay: 0.06 }}
        whileHover={{ scale: 1.015, rotate: -0.3 }}
        style={{ transformOrigin: isCenter ? 'center bottom' : 'left bottom' }}
        className={`font-display text-3xl sm:text-4xl font-extrabold leading-tight text-balance ${titleColor}`}
      >
        {title}
      </motion.h2>

      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: true, amount: 'some' }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1], delay: 0.14 }}
        style={{ transformOrigin: isCenter ? 'center' : 'left' }}
        className={`h-[3px] w-20 ${lineColor} ${isCenter ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
    </div>
  );
};
