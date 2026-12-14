import React, { useEffect, useRef, useState } from 'react';
import { animate, useInView, useMotionValue } from 'framer-motion';

type CountUpProps = {
  to: number;
  suffix?: string;
  duration?: number;
  className?: string;
  label: string;
};

/** Scroll-triggered count-up inspired by React Bits' CountUp component. */
export const CountUp: React.FC<CountUpProps> = ({ to, suffix = '', duration = 2, className, label }) => {
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true, amount: 0.6 });
  const value = useMotionValue(0);
  const [display, setDisplay] = useState('0');

  useEffect(() => {
    const unsubscribe = value.on('change', (latest) => {
      setDisplay(Math.round(latest).toLocaleString('en-IN'));
    });
    return unsubscribe;
  }, [value]);

  useEffect(() => {
    if (!isInView) return;
    const controls = animate(value, to, { duration, ease: 'easeOut' });
    return () => controls.stop();
  }, [duration, isInView, to, value]);

  return <span ref={ref} className={className} aria-label={`${to.toLocaleString('en-IN')}${suffix} ${label}`}>
    <span aria-hidden="true">{display}{suffix}</span>
  </span>;
};

export default CountUp;
