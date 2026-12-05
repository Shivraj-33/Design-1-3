import React from 'react';
import { motion } from 'motion/react';
import { EDITORIAL_EASE } from './EditorialMotion';

interface SectionHeaderProps {
  indexLabel: string;
  eyebrow: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  indexLabel,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
      className={`mb-12 ${align === 'center' ? 'text-center max-w-2xl mx-auto' : 'max-w-3xl'}`}
    >
      <div
        className={`flex items-center gap-3 text-xs tracking-[0.14em] uppercase text-[#244B70] font-medium mb-3 ${
          align === 'center' ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono tabular-nums text-[#B69A65]">{indexLabel}</span>
        <span aria-hidden="true" className="text-[#E9E9E5]">/</span>
        <span>{eyebrow}</span>
      </div>
      <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#142B45] leading-tight tracking-tight">
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-base text-[#30343B]/85 leading-relaxed">
          {subtitle}
        </p>
      )}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5, delay: 0.1, ease: EDITORIAL_EASE }}
        className={`mt-6 h-px w-16 bg-[#B69A65] origin-left ${align === 'center' ? 'mx-auto' : ''}`}
        aria-hidden="true"
      />
    </motion.div>
  );
};
