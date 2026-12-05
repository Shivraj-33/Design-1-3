import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'motion/react';

interface TiltCard3DProps {
  children: React.ReactNode;
  className?: string;
  intensity?: number;
}

export const TiltCard3D: React.FC<TiltCard3DProps> = ({
  children,
  className = '',
  intensity = 6,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 220, damping: 25 });
  const mouseYSpring = useSpring(y, { stiffness: 220, damping: 25 });

  const effectiveIntensity = shouldReduceMotion ? 0 : intensity;
  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], [effectiveIntensity, -effectiveIntensity]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], [-effectiveIntensity, effectiveIntensity]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (shouldReduceMotion || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;
    x.set(xPct);
    y.set(yPct);
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX,
        rotateY,
        transformStyle: 'preserve-3d',
      }}
      className={`relative transition-all duration-300 ${
        isHovered
          ? 'shadow-xl shadow-[#C4A36A]/15 -translate-y-1'
          : 'shadow-sm'
      } ${className}`}
    >
      <div
        style={{
          transform: isHovered && !shouldReduceMotion ? 'translateZ(10px)' : 'translateZ(0px)',
          transformStyle: 'preserve-3d',
          transition: 'transform 0.25s ease-out',
        }}
        className="w-full h-full"
      >
        {children}
      </div>
    </motion.div>
  );
};
