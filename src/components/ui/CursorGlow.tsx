import React, { useEffect, useRef } from 'react';

const CursorGlow: React.FC = () => {
  const glowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const glow = glowRef.current;
    if (!glow || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const hideGlow = () => glow.classList.remove('is-visible');
    const moveGlow = (event: PointerEvent) => {
      if (event.pointerType === 'touch') {
        hideGlow();
        return;
      }
      glow.style.transform = `translate3d(${event.clientX - 120}px, ${event.clientY - 120}px, 0)`;
      glow.classList.add('is-visible');
    };
    window.addEventListener('pointermove', moveGlow, { passive: true });
    document.documentElement.addEventListener('pointerleave', hideGlow);
    window.addEventListener('blur', hideGlow);

    return () => {
      window.removeEventListener('pointermove', moveGlow);
      document.documentElement.removeEventListener('pointerleave', hideGlow);
      window.removeEventListener('blur', hideGlow);
    };
  }, []);

  return <div ref={glowRef} aria-hidden="true" className="cursor-glow" />;
};

export default CursorGlow;
