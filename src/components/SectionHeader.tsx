import React from 'react';
import { motion } from 'motion/react';
import { EDITORIAL_EASE } from './EditorialMotion';

interface SectionHeaderProps {
  indexLabel: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  theme?: 'light' | 'dark';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  indexLabel,
  eyebrow,
  title,
  subtitle,
  align = 'left',
  theme = 'light',
}) => {
  const isDark = theme === 'dark';

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className={`mb-12 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'}`}
    >
      <div
        className={`flex items-center gap-3 text-xs tracking-[0.14em] uppercase font-medium mb-3 ${
          isDark ? 'text-[#B88C96]' : 'text-[#81747A]'
        } ${align === 'center' ? 'justify-center' : ''}`}
      >
        <span className="font-mono tabular-nums text-[#C4A36A] font-semibold">{indexLabel}</span>
        <span aria-hidden="true" className={isDark ? 'text-[#B88C96]/40' : 'text-[#E3D9D0]'}>/</span>
        <span className="tracking-widest">{eyebrow}</span>
      </div>
      <h2
        className={`font-serif text-3xl sm:text-4xl font-semibold leading-tight tracking-tight ${
          isDark ? 'text-[#FFFCF7]' : 'text-[#482735]'
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`mt-4 text-base leading-relaxed ${
            isDark ? 'text-[#F6F1E9]/85' : 'text-[#342C30]/85'
          }`}
        >
          {subtitle}
        </p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.1, ease: EDITORIAL_EASE }}
        className={`mt-6 h-px w-16 bg-[#C4A36A] origin-left ${align === 'center' ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
    </motion.div>
  );
};
