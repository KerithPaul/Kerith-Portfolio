'use client';
import { createElement, useCallback, useEffect, useRef, useState, type ElementType } from 'react';
import { useInView } from 'framer-motion';
import { useBooted } from '@/lib/runtime';

const GLYPHS = '!<>-_\\/[]{}=+*^?#01ABCDEFKPXZ';

type Props = {
  text: string;
  as?: ElementType;
  className?: string;
  /** 'view' runs once when visible; 'hover' runs on pointer enter (and once on view) */
  trigger?: 'view' | 'hover' | 'none';
};

/** Decoder effect: characters cycle through random glyphs, then lock in left to right. */
export function Scramble({ text, as = 'span', className, trigger = 'view' }: Props) {
  const ref = useRef<HTMLElement>(null);
  const [out, setOut] = useState(text);
  const raf = useRef(0);
  const inView = useInView(ref, { once: true });
  const booted = useBooted();

  const run = useCallback(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    cancelAnimationFrame(raf.current);
    const chars = Array.from(text);
    const lockAt = chars.map((_, i) => i * 1.1 + Math.random() * 10);
    let frame = 0;
    const tick = () => {
      frame++;
      let done = true;
      const next = chars
        .map((c, i) => {
          if (c === ' ' || frame >= lockAt[i]) return c;
          done = false;
          return GLYPHS[(Math.random() * GLYPHS.length) | 0];
        })
        .join('');
      setOut(next);
      if (!done) raf.current = requestAnimationFrame(tick);
    };
    tick();
  }, [text]);

  useEffect(() => {
    if (trigger !== 'none' && inView && booted) run();
  }, [inView, booted, run, trigger]);

  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  useEffect(() => setOut(text), [text]);

  return createElement(
    as,
    {
      ref,
      className,
      'aria-label': text,
      onMouseEnter: trigger === 'hover' ? run : undefined,
    },
    <span aria-hidden="true">{out}</span>,
  );
}
