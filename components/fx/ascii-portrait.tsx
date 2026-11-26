'use client';
import { useEffect, useRef } from 'react';

/**
 * Portrait rendered as live ASCII on a paper card. A lens follows the pointer and
 * shows the real photograph through it. On touch, a tap toggles a full reveal.
 */
const RAMP = ' .·:-=+*#%@';

export function AsciiPortrait({ src, alt }: { src: string; alt: string }) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const photo = imgRef.current!;
    const ctx = canvas.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let cells: number[] = []; // brightness 0..1 per cell
    let cols = 0, rows = 0, cw = 0, ch = 0, w = 0, h = 0;
    let raf = 0;
    let visible = false;
    const lens = { x: 0, y: 0, r: 0, target: 0, tx: 0, ty: 0 };
    let ink = '#0e0e0f', accent = '#ff4f1a', mono = 'monospace';

    const img = new Image();
    img.src = src;

    const sample = () => {
      if (!img.complete || !img.naturalWidth) return;
      const r = wrap.getBoundingClientRect();
      if (r.width < 40 || r.height < 40) return; // not laid out yet (or hidden)
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      cw = w < 420 ? 6 : 7.5;
      ch = cw * 1.55;
      cols = Math.floor(w / cw);
      rows = Math.floor(h / ch);
      const off = document.createElement('canvas');
      off.width = cols;
      off.height = rows;
      const o = off.getContext('2d', { willReadFrequently: true })!;
      // cover-fit the photo into the grid
      const s = Math.max(cols / img.naturalWidth, (rows * 1.55) / img.naturalHeight);
      const dw = img.naturalWidth * s, dh = (img.naturalHeight * s) / 1.55;
      o.drawImage(img, (cols - dw) / 2, (rows - dh) / 2, dw, dh);
      const data = o.getImageData(0, 0, cols, rows).data;
      cells = [];
      for (let i = 0; i < cols * rows; i++) {
        const l = (0.299 * data[i * 4] + 0.587 * data[i * 4 + 1] + 0.114 * data[i * 4 + 2]) / 255;
        // contrast curve so the wall reads as paper and hair/jacket read as ink
        cells.push(Math.min(1, Math.max(0, (l - 0.18) / 0.62)) ** 1.25);
      }
      const css = getComputedStyle(document.documentElement);
      ink = '#141312';
      accent = css.getPropertyValue('--accent').trim() || accent;
      mono = css.getPropertyValue('--font-mono').trim() || mono;
    };

    let tick = 0;
    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      ctx.font = `${Math.round(cw * 1.45)}px ${mono}`;
      ctx.textBaseline = 'top';
      tick++;
      for (let y = 0; y < rows; y++) {
        for (let x = 0; x < cols; x++) {
          const b = cells[y * cols + x];
          let idx = Math.round((1 - b) * (RAMP.length - 1));
          // gentle "signal noise": a few cells flicker to neighbouring densities
          if (!reduce && ((x * 73856093) ^ (y * 19349663) ^ (tick >> 2)) % 97 === 0) idx = Math.max(0, Math.min(RAMP.length - 1, idx + ((tick >> 3) % 2 ? 1 : -1)));
          const c = RAMP[idx];
          if (c === ' ') continue;
          const hot = (x * 7 + y * 13) % 53 === 0 && idx > 3;
          ctx.fillStyle = hot ? accent : ink;
          ctx.globalAlpha = hot ? 1 : 0.88;
          ctx.fillText(c, x * cw, y * ch);
        }
      }
      ctx.globalAlpha = 1;
    };

    const loop = () => {
      raf = requestAnimationFrame(loop);
      if (!visible) return;
      lens.r += (lens.target - lens.r) * 0.12;
      lens.x += (lens.tx - lens.x) * 0.2;
      lens.y += (lens.ty - lens.y) * 0.2;
      photo.style.clipPath = `circle(${lens.r.toFixed(1)}px at ${lens.x.toFixed(1)}px ${lens.y.toFixed(1)}px)`;
      if (!reduce || tick === 0) draw();
    };

    img.onload = () => {
      sample();
      draw();
    };
    if (img.complete) sample();

    const ro = new ResizeObserver(() => {
      sample();
      draw();
    });
    ro.observe(wrap);
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(wrap);

    const onMove = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      lens.tx = e.clientX - r.left;
      lens.ty = e.clientY - r.top;
      if (e.pointerType === 'mouse') lens.target = Math.min(w, h) * 0.26;
    };
    const onLeave = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') lens.target = 0;
    };
    const onTap = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') return;
      lens.tx = lens.x = w / 2;
      lens.ty = lens.y = h / 2;
      lens.target = lens.target > 0 ? 0 : Math.hypot(w, h);
    };
    wrap.addEventListener('pointermove', onMove);
    wrap.addEventListener('pointerleave', onLeave);
    wrap.addEventListener('pointerup', onTap);
    raf = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      wrap.removeEventListener('pointermove', onMove);
      wrap.removeEventListener('pointerleave', onLeave);
      wrap.removeEventListener('pointerup', onTap);
    };
  }, [src]);

  return (
    <div ref={wrapRef} className="ascii" data-cursor="hide">
      <canvas ref={canvasRef} className="ascii__canvas" aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img ref={imgRef} src={src} alt={alt} className="ascii__photo" style={{ clipPath: 'circle(0px at 50% 50%)' }} />
      <span className="ascii__hint">
        <span className="hide-touch">Hover to decode</span>
        <span className="show-touch">Tap to decode</span>
      </span>
      <span className="ascii__meta">IMG::KERITH.PNG — 800×800 → ASCII</span>
    </div>
  );
}
