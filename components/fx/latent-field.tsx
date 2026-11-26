'use client';
import { useEffect, useRef } from 'react';

/**
 * "Latent space" hero canvas.
 * ~700 points sit in 7 clusters on a slowly rotating sphere (think: an embedding space).
 * The pointer is the query vector; the k nearest projected points are retrieved and
 * linked to it with similarity labels, and the top hit's cluster lights up.
 * When the pointer is idle (or on touch), the query drifts on its own.
 */
type P = { x: number; y: number; z: number; c: number; n: number[] };

const K = 6;
const CLUSTERS = 7;

function readVar(name: string) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim();
}

export function LatentField({ className = '' }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current!;
    const ctx = canvas.getContext('2d')!;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const small = window.innerWidth < 760;
    const N = small ? 360 : 720;

    /* ---- build the point cloud (deterministic PRNG so SSR/hydration never matters) ---- */
    let seed = 7;
    const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647);
    const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-9)) * Math.cos(2 * Math.PI * rnd());
    const centers = Array.from({ length: CLUSTERS }, (_, i) => {
      // spread centers with a golden-angle spiral
      const y = 1 - (2 * (i + 0.5)) / CLUSTERS;
      const r = Math.sqrt(1 - y * y);
      const t = i * 2.39996;
      return { x: Math.cos(t) * r, y, z: Math.sin(t) * r };
    });
    const pts: P[] = Array.from({ length: N }, (_, i) => {
      const noise = i % 9 === 0;
      const c = i % CLUSTERS;
      const base = centers[c];
      const s = noise ? 0.9 : 0.2;
      let x = base.x + gauss() * s;
      let y = base.y + gauss() * s;
      let z = base.z + gauss() * s;
      const len = Math.hypot(x, y, z) || 1;
      const r = 0.78 + rnd() * 0.3;
      x = (x / len) * r;
      y = (y / len) * r;
      z = (z / len) * r;
      return { x, y, z, c: noise ? -1 : c, n: [] };
    });
    // precompute 2 nearest same-cluster neighbours → faint constellation edges
    pts.forEach((p, i) => {
      if (p.c < 0) return;
      const near: [number, number][] = [];
      pts.forEach((q, j) => {
        if (i === j || q.c !== p.c) return;
        near.push([(p.x - q.x) ** 2 + (p.y - q.y) ** 2 + (p.z - q.z) ** 2, j]);
      });
      near.sort((a, b) => a[0] - b[0]);
      p.n = near.slice(0, 2).map((x) => x[1]);
    });

    /* ---- state ---- */
    let w = 0, h = 0, dpr = 1;
    let colors = { fg: '#ede9e3', accent: '#ff4f1a', muted: '#7a7772', mono: 'monospace' };
    const syncColors = () => {
      colors = {
        fg: readVar('--fg') || colors.fg,
        accent: readVar('--accent') || colors.accent,
        muted: readVar('--muted') || colors.muted,
        mono: readVar('--font-mono') || 'monospace',
      };
    };
    syncColors();
    const mo = new MutationObserver(syncColors);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });

    const resize = () => {
      const r = canvas.getBoundingClientRect();
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = r.width;
      h = r.height;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    const ro = new ResizeObserver(resize);
    ro.observe(canvas);

    const mouse = { x: -1, y: -1, last: -1e9, active: false };
    const q = { x: 0, y: 0 };
    const tilt = { x: 0, y: 0 };
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      const r = canvas.getBoundingClientRect();
      mouse.x = e.clientX - r.left;
      mouse.y = e.clientY - r.top;
      mouse.active = mouse.y >= 0 && mouse.y <= r.height;
      mouse.last = performance.now();
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    let visible = true;
    const io = new IntersectionObserver(([e]) => (visible = e.isIntersecting));
    io.observe(canvas);

    const proj = new Float32Array(N * 3); // sx, sy, depth
    let raf = 0;
    let angle = 0.6;
    let start = performance.now();

    const frame = (now: number) => {
      raf = requestAnimationFrame(frame);
      if (!visible || document.hidden) return;
      const t = (now - start) / 1000;
      if (!reduce) angle += 0.0016;

      const cx = w > 900 ? w * 0.64 : w * 0.5;
      const cy = w > 900 ? h * 0.46 : h * 0.4;
      const S = Math.min(w * (w > 900 ? 0.36 : 0.52), h * 0.46);

      // query position: pointer, or a slow lissajous drift
      const idle = !mouse.active || now - mouse.last > 2600;
      const tx = idle ? cx + Math.cos(t * 0.37) * S * 0.75 : mouse.x;
      const ty = idle ? cy + Math.sin(t * 0.53) * S * 0.6 : mouse.y;
      q.x += (tx - q.x) * (idle ? 0.04 : 0.22);
      q.y += (ty - q.y) * (idle ? 0.04 : 0.22);
      tilt.x += (((q.y - cy) / (h || 1)) * 0.5 - tilt.x) * 0.05;
      tilt.y += (((q.x - cx) / (w || 1)) * 0.6 - tilt.y) * 0.05;

      const ca = Math.cos(angle + tilt.y), sa = Math.sin(angle + tilt.y);
      const cb = Math.cos(tilt.x - 0.25), sb = Math.sin(tilt.x - 0.25);
      const f = 2.6;
      for (let i = 0; i < N; i++) {
        const p = pts[i];
        const x1 = p.x * ca - p.z * sa;
        const z1 = p.x * sa + p.z * ca;
        const y1 = p.y * cb - z1 * sb;
        const z2 = p.y * sb + z1 * cb;
        const s = f / (f + z2);
        proj[i * 3] = cx + x1 * s * S;
        proj[i * 3 + 1] = cy + y1 * s * S;
        proj[i * 3 + 2] = z2; // -1 (front) .. 1 (back)
      }

      // k-nearest neighbours in screen space (front hemisphere preferred)
      const best: { i: number; d: number }[] = [];
      for (let i = 0; i < N; i++) {
        const dx = proj[i * 3] - q.x, dy = proj[i * 3 + 1] - q.y;
        const d = Math.sqrt(dx * dx + dy * dy) + (proj[i * 3 + 2] + 1) * 6;
        if (best.length < K || d < best[best.length - 1].d) {
          best.push({ i, d });
          best.sort((a, b) => a.d - b.d);
          if (best.length > K) best.pop();
        }
      }
      const hotCluster = best.length ? pts[best[0].i].c : -2;

      ctx.clearRect(0, 0, w, h);

      // constellation edges
      ctx.lineWidth = 1;
      for (let i = 0; i < N; i++) {
        const p = pts[i];
        if (!p.n.length) continue;
        const depth = (1 - proj[i * 3 + 2]) / 2; // 0 back .. 1 front
        const hot = p.c === hotCluster;
        ctx.strokeStyle = hot ? colors.accent : colors.fg;
        ctx.globalAlpha = (hot ? 0.32 : 0.09) * depth;
        ctx.beginPath();
        for (const j of p.n) {
          ctx.moveTo(proj[i * 3], proj[i * 3 + 1]);
          ctx.lineTo(proj[j * 3], proj[j * 3 + 1]);
        }
        ctx.stroke();
      }

      // points
      for (let i = 0; i < N; i++) {
        const depth = (1 - proj[i * 3 + 2]) / 2;
        const hot = pts[i].c === hotCluster;
        ctx.fillStyle = hot ? colors.accent : colors.fg;
        ctx.globalAlpha = (hot ? 1 : 0.7) * (0.3 + depth * 0.7);
        const r = (hot ? 1.9 : 1.3) * (0.6 + depth * 0.8);
        ctx.fillRect(proj[i * 3] - r / 2, proj[i * 3 + 1] - r / 2, r, r);
      }

      // retrieval links + similarity labels
      ctx.font = `10px ${colors.mono}`;
      best.forEach(({ i, d }, rank) => {
        const sx = proj[i * 3], sy = proj[i * 3 + 1];
        const sim = Math.exp(-d / 220);
        ctx.globalAlpha = 0.9 - rank * 0.1;
        ctx.strokeStyle = colors.accent;
        ctx.setLineDash(rank === 0 ? [] : [3, 4]);
        ctx.beginPath();
        ctx.moveTo(q.x, q.y);
        ctx.lineTo(sx, sy);
        ctx.stroke();
        ctx.setLineDash([]);
        ctx.fillStyle = colors.accent;
        ctx.beginPath();
        ctx.arc(sx, sy, rank === 0 ? 3.5 : 2.4, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 0.85 - rank * 0.08;
        ctx.fillStyle = colors.fg;
        ctx.fillText(`${sim.toFixed(2)}`, sx + 7, sy - 6);
      });

      // query crosshair
      ctx.globalAlpha = 1;
      ctx.strokeStyle = colors.accent;
      ctx.lineWidth = 1;
      const pulse = 10 + Math.sin(t * 3) * 2;
      ctx.beginPath();
      ctx.arc(q.x, q.y, pulse, 0, Math.PI * 2);
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(q.x - 18, q.y);
      ctx.lineTo(q.x - 5, q.y);
      ctx.moveTo(q.x + 5, q.y);
      ctx.lineTo(q.x + 18, q.y);
      ctx.moveTo(q.x, q.y - 18);
      ctx.lineTo(q.x, q.y - 5);
      ctx.moveTo(q.x, q.y + 5);
      ctx.lineTo(q.x, q.y + 18);
      ctx.stroke();
      ctx.fillStyle = colors.muted;
      ctx.fillText(`q · k=${K} · cluster ${hotCluster < 0 ? '—' : String(hotCluster + 1).padStart(2, '0')}`, q.x + 16, q.y + 26);
      ctx.globalAlpha = 1;
    };

    if (reduce) {
      // single static frame
      frame(performance.now());
      cancelAnimationFrame(raf);
    } else raf = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('pointermove', onMove);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
    };
  }, []);

  return <canvas ref={ref} className={`latent-field ${className}`} aria-hidden="true" />;
}
