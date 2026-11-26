'use client';
import { useEffect, useRef, useState, type ReactNode } from 'react';
import {
  animate,
  motion,
  useAnimationFrame,
  useInView,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
} from 'framer-motion';
import { EASE_OUT } from '@/lib/runtime';

/* ------------------------------------------------------------------ Reveal */
export function Reveal({
  children,
  className = '',
  delay = 0,
  y = 40,
  as = 'div',
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'li' | 'article';
}) {
  const Tag = as === 'li' ? motion.li : as === 'article' ? motion.article : motion.div;
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -10% 0px' }}
      transition={{ duration: 1.1, ease: EASE_OUT, delay }}
    >
      {children}
    </Tag>
  );
}

/* ----------------------------------------------------------------- Counter */
export function Counter({ to, pad = 2 }: { to: number; pad?: number }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true });
  const [v, setV] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const c = animate(0, to, { duration: 1.8, ease: EASE_OUT, onUpdate: (x) => setV(Math.round(x)) });
    return () => c.stop();
  }, [inView, to]);
  return <span ref={ref}>{String(v).padStart(pad, '0')}</span>;
}

/* ---------------------------------------------------------------- Magnetic */
export function Magnetic({ children, strength = 0.35, className = '' }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const cfg = { stiffness: 180, damping: 14, mass: 0.35 };
  const x = useSpring(0, cfg);
  const y = useSpring(0, cfg);
  return (
    <motion.div
      ref={ref}
      className={`magnetic ${className}`}
      style={{ x, y }}
      onMouseMove={(e) => {
        const r = ref.current!.getBoundingClientRect();
        x.set((e.clientX - (r.left + r.width / 2)) * strength);
        y.set((e.clientY - (r.top + r.height / 2)) * strength);
      }}
      onMouseLeave={() => {
        x.set(0);
        y.set(0);
      }}
    >
      {children}
    </motion.div>
  );
}

/* -------------------------------------------------------- Velocity marquee */
const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

function MarqueeRow({ words, base, outline }: { words: string[]; base: number; outline?: boolean }) {
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const velocity = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(velocity, [0, 1000], [0, 4], { clamp: false });
  const skew = useTransform(velocity, [-2500, 2500], [-10, 10]);
  const x = useTransform(baseX, (v) => `${wrap(-50, 0, v)}%`);
  const dir = useRef(1);

  useAnimationFrame((_, delta) => {
    let move = dir.current * base * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * f;
    baseX.set(baseX.get() + move);
  });

  const copy = (
    <span className="marquee__copy">
      {[...words, ...words].map((w, i) => (
        <span key={i} className="marquee__item">
          {w}
          <svg className="marquee__star" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 0 14.6 9.4 24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z" />
          </svg>
        </span>
      ))}
    </span>
  );

  return (
    <div className={`marquee__row ${outline ? 'marquee__row--outline' : ''}`}>
      <motion.div className="marquee__track" style={{ x, skewX: skew }}>
        {copy}
        {copy}
      </motion.div>
    </div>
  );
}

export function VelocityMarquee({ words }: { words: string[] }) {
  return (
    <section className="marquee" aria-label={words.join(', ')}>
      <MarqueeRow words={words} base={-3} />
      <MarqueeRow words={[...words].reverse()} base={3} outline />
    </section>
  );
}
