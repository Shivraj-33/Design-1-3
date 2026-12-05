import React from 'react';
import { motion, useScroll, useSpring } from 'motion/react';

export const EDITORIAL_EASE = [0.16, 1, 0.3, 1] as const;

export const ReadingProgressBar: React.FC = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      aria-hidden="true"
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-[#B69A65] origin-left z-50 pointer-events-none no-print"
      style={{ scaleX }}
    />
  );
};

interface EditorialRevealProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  yOffset?: number;
}

export const EditorialReveal: React.FC<EditorialRevealProps> = ({
  children,
  className,
  delay = 0,
  yOffset = 18,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: yOffset }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.48, delay, ease: EDITORIAL_EASE }}
      className={className}
    >
      {children}
    </motion.div>
  );
};
