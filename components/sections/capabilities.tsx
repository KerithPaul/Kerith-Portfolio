'use client';
import { useLayoutEffect, useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { capabilities } from '@/lib/site';
import { useMedia } from '@/lib/runtime';

const GLYPHS = ['agents', 'retrieval', 'documents', 'delivery'] as const;

function Glyph({ kind }: { kind: (typeof GLYPHS)[number] }) {
  // Small animated diagrams, one per capability (pure CSS animation).
  if (kind === 'agents')
    return (
      <div className="glyph glyph--agents" aria-hidden="true">
        {Array.from({ length: 6 }).map((_, i) => (
          <span key={i} style={{ '--i': i } as React.CSSProperties} />
        ))}
        <b />
      </div>
    );
  if (kind === 'retrieval')
    return (
      <div className="glyph glyph--retrieval" aria-hidden="true">
        {Array.from({ length: 8 }).map((_, i) => (
          <span key={i} style={{ '--i': i } as React.CSSProperties} />
        ))}
      </div>
    );
  if (kind === 'documents')
    return (
      <div className="glyph glyph--documents" aria-hidden="true">
        <span />
        <span />
        <span />
        <i />
      </div>
    );
  return (
    <div className="glyph glyph--delivery" aria-hidden="true">
      {Array.from({ length: 9 }).map((_, i) => (
        <span key={i} style={{ '--i': i } as React.CSSProperties} />
      ))}
    </div>
  );
}

/** Pinned section: vertical scroll drives a horizontal track of capability panels. */
export function Capabilities() {
  const section = useRef<HTMLElement>(null);
  const track = useRef<HTMLDivElement>(null);
  const desktop = useMedia('(min-width: 900px)', true);
  const [dist, setDist] = useState(0);

  useLayoutEffect(() => {
    if (!desktop) return setDist(0);
    const measure = () => setDist(Math.max(0, (track.current?.scrollWidth ?? 0) - window.innerWidth));
    measure();
    const ro = new ResizeObserver(measure);
    if (track.current) ro.observe(track.current);
    window.addEventListener('resize', measure);
    return () => {
      ro.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, [desktop]);

  const { scrollYProgress } = useScroll({ target: section, offset: ['start start', 'end end'] });
  const x = useTransform(scrollYProgress, [0, 1], [0, -dist]);
  const bar = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section ref={section} className="caps" style={desktop ? { height: `calc(100vh + ${dist}px)` } : undefined}>
      <div className="caps__sticky">
        <motion.div ref={track} className="caps__track" style={desktop ? { x } : undefined}>
          <div className="caps__intro">
            <span className="eyebrow">( 03 ) — Capabilities</span>
            <h2 className="display">
              What I <span className="serif-accent">build</span>,
              <br />
              end to end.
            </h2>
            <p className="muted">From the first prompt to the Docker image: the four kinds of system I design, build and ship.</p>
          </div>
          {capabilities.map((c, i) => (
            <article className="cap" key={c.key}>
              <div className="cap__top">
                <span className="cap__num">{String(i + 1).padStart(2, '0')}</span>
                <span className="mono">{c.key}</span>
              </div>
              <Glyph kind={GLYPHS[i]} />
              <h3>{c.title}</h3>
              <p>{c.body}</p>
              <ul className="chips">
                {c.items.map((it) => (
                  <li key={it}>{it}</li>
                ))}
              </ul>
            </article>
          ))}
        </motion.div>
        {desktop && (
          <div className="caps__progress" aria-hidden="true">
            <motion.span style={{ scaleX: bar }} />
          </div>
        )}
      </div>
    </section>
  );
}
