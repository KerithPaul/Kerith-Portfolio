'use client';
import { createElement, useRef, type CSSProperties, type ElementType } from 'react';
import { useInView } from 'framer-motion';
import { useBooted } from '@/lib/runtime';

type Line = string | { text: string; className?: string };

type Props = {
  lines: Line[];
  as?: ElementType;
  className?: string;
  /** ms before the first character moves */
  delay?: number;
  /** ms between characters / words */
  stagger?: number;
  by?: 'char' | 'word';
};

/**
 * Masked text reveal: every character (or word) rises out of its own clipped box.
 * Waits for the preloader to finish, then for the element to enter the viewport.
 * Animation itself is CSS (transform + transition-delay), so it stays cheap.
 */
export function SplitReveal({ lines, as = 'h1', className = '', delay = 0, stagger = 24, by = 'char' }: Props) {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: '0px 0px -8% 0px' });
  const booted = useBooted();
  const label = lines.map((l) => (typeof l === 'string' ? l : l.text)).join(' ');
  let i = 0;

  return createElement(
    as,
    {
      ref,
      className: `split ${inView && booted ? 'is-in' : ''} ${className}`,
      'aria-label': label,
      style: { '--d': `${delay}ms`, '--st': `${stagger}ms` } as CSSProperties,
    },
    lines.map((line, li) => {
      const { text, className: lc } = typeof line === 'string' ? { text: line, className: '' } : line;
      return (
        <span key={li} className={`split__line ${lc ?? ''}`} aria-hidden="true">
          {text.split(' ').map((word, wi) => (
            <span key={wi}>
              {wi > 0 && ' '}
              <span className="split__word">
                {by === 'char' ? (
                  Array.from(word).map((c, ci) => (
                    <span key={ci} className="split__ch" style={{ '--i': i++ } as CSSProperties}>
                      {c}
                    </span>
                  ))
                ) : (
                  <span className="split__ch" style={{ '--i': i++ } as CSSProperties}>
                    {word}
                  </span>
                )}
              </span>
            </span>
          ))}
        </span>
      );
    }),
  );
}
