import React from 'react';
import { motion } from 'framer-motion';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hoverEffect?: boolean;
  dark?: boolean;
  onClick?: () => void;
  spotlight?: boolean;
  glare?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  className = '',
  hoverEffect = true,
  dark = false,
  onClick,
  spotlight = false,
  glare = false,
}) => {
  const cardClasses = `${
    dark ? 'luxury-glass-dark text-brand-ivory' : 'luxury-glass text-brand-charcoal'
  } rounded-lg p-6 ${onClick ? 'cursor-pointer' : ''} ${spotlight || glare ? 'group relative overflow-hidden' : ''} ${className}`;

  const spotlightLayer = spotlight ? (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{ background: 'radial-gradient(260px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(212, 175, 55, 0.24), transparent 78%)' }}
    />
  ) : null;

  const glareLayer = glare ? (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
      style={{ background: 'radial-gradient(320px circle at var(--spotlight-x, 50%) var(--spotlight-y, 50%), rgba(255, 255, 255, 0.28), rgba(212, 175, 55, 0.08) 36%, transparent 76%)' }}
    />
  ) : null;

  const handlePointerMove = spotlight || glare
    ? (event: React.PointerEvent<HTMLDivElement>) => {
        const bounds = event.currentTarget.getBoundingClientRect();
        event.currentTarget.style.setProperty('--spotlight-x', `${event.clientX - bounds.left}px`);
        event.currentTarget.style.setProperty('--spotlight-y', `${event.clientY - bounds.top}px`);
      }
    : undefined;

  if (hoverEffect) {
    return (
      <motion.div
        whileHover={{ 
          y: -6, 
          boxShadow: "var(--shadow-glass-hover)",
          borderColor: "var(--border-glass-hover)"
        }}
        transition={{ type: "spring", stiffness: 300, damping: 20 }}
        onClick={onClick}
        onPointerMove={handlePointerMove}
        className={cardClasses}
      >
        {spotlightLayer}
        {glareLayer}
        <div className={spotlight || glare ? 'relative z-10' : undefined}>{children}</div>
      </motion.div>
    );
  }

  return (
    <div onClick={onClick} onPointerMove={handlePointerMove} className={cardClasses}>
      {spotlightLayer}
        {glareLayer}
        <div className={spotlight || glare ? 'relative z-10' : undefined}>{children}</div>
    </div>
  );
};
