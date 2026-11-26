'use client';
import { useEffect, useRef } from 'react';

/**
 * Two-part cursor: a precise dot plus a lagging ring (mix-blend: difference).
 * Elements can opt into modes with data-cursor="view|hide" and data-cursor-label.
 * Only active on fine pointers; touch devices keep their native behaviour.
 */
export function Cursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const label = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const fine = window.matchMedia('(hover: hover) and (pointer: fine)');
    if (!fine.matches) return;
    const html = document.documentElement;
    html.classList.add('has-cursor');
    const d = dot.current!, r = ring.current!, l = label.current!;
    let x = window.innerWidth / 2, y = window.innerHeight / 2, rx = x, ry = y;
    let raf = 0;
    let shown = false;

    const onMove = (e: PointerEvent) => {
      x = e.clientX;
      y = e.clientY;
      if (!shown) {
        shown = true;
        rx = x;
        ry = y;
        html.classList.add('cursor-on');
      }
      d.style.transform = `translate3d(${x}px, ${y}px, 0)`;
    };
    const onOver = (e: MouseEvent) => {
      const t = e.target as Element;
      const el = t.closest?.('[data-cursor], a, button, input, textarea, select, label, [role="button"]');
      let mode = 'default';
      let text = '';
      if (el) {
        mode = el.getAttribute('data-cursor') ?? (el.matches('input, textarea, select') ? 'text' : 'link');
        text = el.getAttribute('data-cursor-label') ?? '';
      }
      r.dataset.mode = mode;
      d.dataset.mode = mode;
      l.textContent = text;
    };
    const onDown = () => r.classList.add('is-down');
    const onUp = () => r.classList.remove('is-down');
    const onLeave = () => {
      shown = false;
      html.classList.remove('cursor-on');
    };

    const loop = () => {
      rx += (x - rx) * 0.17;
      ry += (y - ry) * 0.17;
      r.style.transform = `translate3d(${rx}px, ${ry}px, 0)`;
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);

    window.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('mouseover', onOver);
    window.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    document.documentElement.addEventListener('mouseleave', onLeave);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      document.removeEventListener('mouseover', onOver);
      window.removeEventListener('pointerdown', onDown);
      window.removeEventListener('pointerup', onUp);
      document.documentElement.removeEventListener('mouseleave', onLeave);
      html.classList.remove('has-cursor', 'cursor-on');
    };
  }, []);

  return (
    <>
      <div ref={ring} className="cursor-ring" data-mode="default" aria-hidden="true">
        <span ref={label} className="cursor-ring__label" />
      </div>
      <div ref={dot} className="cursor-dot" data-mode="default" aria-hidden="true" />
    </>
  );
}
