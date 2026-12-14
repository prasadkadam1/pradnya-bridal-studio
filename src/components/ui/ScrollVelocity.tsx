import { useEffect, useRef, useState } from 'react';
import {
  motion,
  useAnimationFrame,
  useReducedMotion,
  useScroll,
  useSpring,
  useVelocity,
  useMotionValue,
} from 'framer-motion';

interface ScrollVelocityProps {
  text: string;
  className?: string;
  speed?: number;
}

const COPY_COUNT = 6;

const ScrollVelocity: React.FC<ScrollVelocityProps> = ({
  text,
  className = '',
  speed = 42,
}) => {
  const copyRef = useRef<HTMLDivElement>(null);
  const [copyWidth, setCopyWidth] = useState(0);
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 50, stiffness: 400 });
  const shouldReduceMotion = useReducedMotion();
  const labels = text.split(' • ');

  useEffect(() => {
    const copy = copyRef.current;
    if (!copy) return undefined;

    const measure = () => setCopyWidth(copy.getBoundingClientRect().width);
    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(copy);
    measure();

    return () => resizeObserver.disconnect();
  }, [text]);

  useAnimationFrame((_, delta) => {
    if (!copyWidth || shouldReduceMotion) return;

    const velocity = smoothVelocity.get();
    const direction = Math.abs(velocity) > 5 ? (velocity > 0 ? -1 : 1) : -1;
    const acceleration = Math.min(Math.abs(velocity) / 500, 3);
    const distance = speed * (1 + acceleration) * (delta / 1000);
    const nextX = x.get() + direction * distance;

    if (direction < 0 && nextX <= -copyWidth) {
      x.set(nextX + copyWidth);
    } else if (direction > 0 && nextX >= 0) {
      x.set(nextX - copyWidth);
    } else {
      x.set(nextX);
    }
  });

  return (
    <div className="overflow-hidden" aria-label={text}>
      <span className="sr-only">{text}</span>
      <motion.div
        className="flex w-max will-change-transform"
        style={{ x }}
        aria-hidden="true"
      >
        {Array.from({ length: COPY_COUNT }, (_, copyIndex) => (
          <div
            className={`flex shrink-0 items-center gap-5 whitespace-nowrap pr-5 ${className}`}
            key={copyIndex}
            ref={copyIndex === 0 ? copyRef : undefined}
          >
            {labels.map((label, labelIndex) => (
              <span className="contents" key={`${label}-${labelIndex}`}>
                <span>{label}</span>
                <span className="text-brand-gold" aria-hidden="true">•</span>
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
};

export default ScrollVelocity;
