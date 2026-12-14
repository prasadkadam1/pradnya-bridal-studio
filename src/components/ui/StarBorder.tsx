import React from 'react';
import { motion } from 'framer-motion';

type StarBorderProps = { children: React.ReactNode; className?: string };

/** Animated gold star-border treatment inspired by React Bits Star Border. */
const StarBorder: React.FC<StarBorderProps> = ({ children, className = '' }) => (
  <div className={`relative isolate overflow-hidden rounded-lg p-[2px] ${className}`}>
    <motion.div
      aria-hidden="true"
      className="pointer-events-none absolute left-1/2 top-1/2 aspect-square w-[220%] -translate-x-1/2 -translate-y-1/2"
      style={{ background: 'conic-gradient(from 0deg, transparent 0deg 292deg, rgba(212,175,55,0.38) 304deg, rgba(255,248,220,1) 312deg, rgba(212,175,55,0.75) 320deg, transparent 334deg 360deg)' }}
      animate={{ rotate: 360 }}
      transition={{ duration: 7, ease: 'linear', repeat: Infinity }}
    />
    <div className="relative z-10 h-full rounded-[inherit]">{children}</div>
  </div>
);

export default StarBorder;
