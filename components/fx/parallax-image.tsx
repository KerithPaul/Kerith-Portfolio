'use client';
import { useRef, type ReactNode } from 'react';
import { motion, useInView, useScroll, useTransform } from 'framer-motion';
import { EASE_IN_OUT } from '@/lib/runtime';

/** Image that wipes in with a clip-path, then drifts slower than the page while scrolling. */
export function ParallaxImage({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -10% 0px' });
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['-8%', '8%']);
  return (
    <motion.div
      ref={ref}
      className="parallax"
      initial={{ clipPath: 'inset(100% 0% 0% 0%)' }}
      animate={inView ? { clipPath: 'inset(0% 0% 0% 0%)' } : undefined}
      transition={{ duration: 1.4, ease: EASE_IN_OUT }}
    >
      <motion.div className="parallax__inner" style={{ y }}>
        {children}
      </motion.div>
    </motion.div>
  );
}
