'use client';
import { useEffect, useState } from 'react';
import { markBooted } from '@/lib/runtime';

const LOG = [
  'kp-runtime v3.2 — cold start',
  'loading résumé into context',
  'building bm25 index',
  'connecting vector store',
  'spawning agents',
  'grounding citations',
  'status: online',
];

/**
 * First-visit boot sequence. Rendered by the server so content never flashes,
 * hidden by an inline script (html.is-booted) on later visits in the same session.
 */
export function Preloader() {
  const [progress, setProgress] = useState(0);
  const [phase, setPhase] = useState<'run' | 'exit' | 'done'>('run');

  useEffect(() => {
    const html = document.documentElement;
    if (html.classList.contains('is-booted')) {
      markBooted();
      setPhase('done');
      return;
    }
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const duration = reduce ? 300 : 2100;
    html.classList.add('is-loading');
    const start = performance.now();
    let raf = 0;
    let t1 = 0, t2 = 0;
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration);
      // stepped, slightly uneven progress feels like real work
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.floor(eased * 100));
      if (t < 1) raf = requestAnimationFrame(tick);
      else {
        t1 = window.setTimeout(() => {
          setPhase('exit');
          html.classList.remove('is-loading');
          try {
            sessionStorage.setItem('kp-booted', '1');
          } catch {}
          markBooted();
          t2 = window.setTimeout(() => setPhase('done'), 1200);
        }, reduce ? 0 : 250);
      }
    };
    raf = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(raf);
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      html.classList.remove('is-loading');
    };
  }, []);

  if (phase === 'done') return null;
  const visible = Math.min(LOG.length, Math.floor((progress / 100) * LOG.length) + 1);

  return (
    <div className={`preloader ${phase === 'exit' ? 'is-exit' : ''}`} aria-hidden="true">
      <div className="preloader__panel">
        <div className="preloader__top">
          <span>Kerith Paul Perla</span>
          <span>AI Engineer — Hyderabad, IN</span>
        </div>
        <ol className="preloader__log">
          {LOG.slice(0, visible).map((l, i) => (
            <li key={l}>
              <span className="preloader__t">[{(i * 0.17).toFixed(2).padStart(5, '0')}]</span> {l}
              {i < LOG.length - 1 && <span className="preloader__ok"> ok</span>}
            </li>
          ))}
        </ol>
        <div className="preloader__bottom">
          <div className="preloader__bar">
            <span style={{ transform: `scaleX(${progress / 100})` }} />
          </div>
          <span className="preloader__count">{String(progress).padStart(3, '0')}</span>
        </div>
      </div>
    </div>
  );
}
