import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';
import { EDITORIAL_EASE } from './EditorialMotion';
import { parseCountNumber, formatCountValue } from '../utils/numberFormat';

interface CountUpNumberProps {
  value: string | number;
  duration?: number;
  delay?: number;
  className?: string;
}

export const CountUpNumber: React.FC<CountUpNumberProps> = ({
  value,
  duration = 1.4,
  delay = 0,
  className = '',
}) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.15 });
  const shouldReduceMotion = useReducedMotion();

  const stringVal = String(value);
  const { prefix, numericValue, suffix } = parseCountNumber(value);

  const [displayValue, setDisplayValue] = useState<string>(() => {
    if (numericValue === null || shouldReduceMotion) {
      return stringVal;
    }
    return `${prefix}0${suffix}`;
  });

  useEffect(() => {
    if (numericValue === null || shouldReduceMotion) {
      setDisplayValue(stringVal);
      return;
    }

    if (isInView) {
      let isMounted = true;
      const timeoutId = setTimeout(() => {
        const controls = animate(0, numericValue, {
          duration,
          ease: EDITORIAL_EASE,
          onUpdate: (latest) => {
            if (isMounted) {
              setDisplayValue(formatCountValue(prefix, latest, suffix));
            }
          },
        });
        return () => controls.stop();
      }, delay * 1000);

      return () => {
        isMounted = false;
        clearTimeout(timeoutId);
      };
    }
  }, [isInView, numericValue, shouldReduceMotion, stringVal, prefix, suffix, duration, delay]);

  return (
    <span ref={ref} className={`tabular-nums inline-block ${className}`}>
      {displayValue}
    </span>
  );
};
