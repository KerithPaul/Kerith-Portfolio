'use client';
import Link from 'next/link';
import { useState } from 'react';
import { motion, useMotionValue, useSpring } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/site';

/**
 * Editorial index of systems. On hover, the row floods with the accent and a
 * preview card follows the pointer; the card's content slides to the hovered project.
 */
export function ProjectList({ items }: { items: Project[] }) {
  const [active, setActive] = useState<number | null>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 24, mass: 0.5 });
  const sy = useSpring(y, { stiffness: 220, damping: 24, mass: 0.5 });

  return (
    <div
      className="plist"
      onMouseMove={(e) => {
        x.set(e.clientX);
        y.set(e.clientY);
      }}
      onMouseLeave={() => setActive(null)}
    >
      <div className="plist__head" aria-hidden="true">
        <span>No.</span>
        <span>System</span>
        <span className="hide-md">Focus</span>
        <span className="hide-sm">Context</span>
      </div>
      <ul>
        {items.map((p, i) => (
          <li key={p.slug}>
            <Link
              href={`/projects/${p.slug}`}
              className="plist__row"
              onMouseEnter={() => setActive(i)}
              data-cursor="invert"
              data-cursor-label="Open"
            >
              <span className="plist__fill" aria-hidden="true" />
              <span className="plist__idx">{String(i + 1).padStart(2, '0')}</span>
              <span className="plist__title">
                <span className="plist__name">{p.title}</span>
                <span className="plist__kind">{p.kind}</span>
              </span>
              <span className="plist__tags hide-md">
                {p.tags.map((t) => (
                  <span key={t}>{t}</span>
                ))}
              </span>
              <span className="plist__origin hide-sm">{p.origin}</span>
              <ArrowUpRight className="plist__arrow" size={26} aria-hidden="true" />
            </Link>
          </li>
        ))}
      </ul>

      <motion.div className={`plist__preview ${active !== null ? 'is-on' : ''}`} style={{ x: sx, y: sy }} aria-hidden="true">
        <div className="plist__stack" style={{ transform: `translateY(${-(active ?? 0) * 100}%)` }}>
          {items.map((p, i) => (
            <div className="plist__card" key={p.slug}>
              <div className="plist__card-top">
                <span>{String(i + 1).padStart(2, '0')} / {String(items.length).padStart(2, '0')}</span>
                <span>{p.origin}</span>
              </div>
              <div className="plist__card-flow">
                {p.pipeline.map((s, si) => (
                  <span key={s.label} style={{ '--i': si } as React.CSSProperties}>
                    {s.label}
                  </span>
                ))}
              </div>
              <div className="plist__card-stack">{p.stack.slice(0, 4).join(' · ')}</div>
            </div>
          ))}
        </div>
      </motion.div>
    </div>
  );
}
