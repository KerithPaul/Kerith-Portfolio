'use client';
import { useRef, type ReactNode } from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/** Vertical timeline whose spine fills as you scroll through it. */
export function Timeline({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'end 0.6'] });
  const scaleY = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });
  return (
    <div ref={ref} className="timeline">
      <div className="timeline__spine" aria-hidden="true">
        <motion.span style={{ scaleY }} />
      </div>
      {children}
    </div>
  );
}
