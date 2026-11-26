'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { getLenis, scrollToTop } from '@/lib/runtime';
import { projects } from '@/lib/site';

/**
 * Curtain transition between routes.
 * Internal link clicks are intercepted: two layers wipe up to cover the screen,
 * the route changes underneath, then the layers continue upward to reveal the new page.
 */
type Phase = 'idle' | 'cover' | 'reveal';

let navigateImpl: ((href: string) => void) | null = null;
/** Navigate with the curtain transition (falls back to a normal navigation). */
export function navigate(href: string) {
  if (navigateImpl) navigateImpl(href);
  else window.location.assign(href);
}

function labelFor(path: string) {
  if (path === '/') return 'Index';
  const p = projects.find((x) => path === `/projects/${x.slug}`);
  if (p) return p.title;
  const map: Record<string, string> = {
    '/about': 'About',
    '/projects': 'Work',
    '/experience': 'Experience',
    '/skills': 'Stack',
    '/contact': 'Contact',
    '/writing': 'Notes',
  };
  return map[path] ?? 'Loading';
}

export function PageTransition() {
  const router = useRouter();
  const pathname = usePathname();
  const [phase, setPhase] = useState<Phase>('idle');
  const [target, setTarget] = useState('/');
  const phaseRef = useRef<Phase>('idle');
  phaseRef.current = phase;

  useEffect(() => {
    const go = (href: string) => {
      const url = new URL(href, window.location.href);
      if (url.pathname === window.location.pathname) {
        if (!url.hash) scrollToTop();
        return;
      }
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        router.push(url.pathname + url.search + url.hash);
        return;
      }
      setTarget(url.pathname);
      setPhase('cover');
      getLenis()?.stop();
      window.setTimeout(() => router.push(url.pathname + url.search + url.hash), 650);
    };
    navigateImpl = go;

    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = (e.target as Element | null)?.closest?.('a');
      if (!a) return;
      const href = a.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//')) return;
      if ((a.target && a.target !== '_self') || a.hasAttribute('download')) return;
      if (/\.[a-z0-9]{2,4}$/i.test(href.split(/[?#]/)[0])) return; // files, e.g. resume.pdf
      e.preventDefault();
      e.stopPropagation(); // keep next/link from navigating instantly
      if (phaseRef.current !== 'idle') return;
      go(href);
    };
    document.addEventListener('click', onClick, true);
    return () => {
      document.removeEventListener('click', onClick, true);
      navigateImpl = null;
    };
  }, [router]);

  // route changed underneath the curtain → reset scroll and lift it
  useEffect(() => {
    if (phaseRef.current !== 'cover') return;
    const lenis = getLenis();
    lenis?.scrollTo(0, { immediate: true, force: true });
    window.scrollTo(0, 0);
    lenis?.start();
    const t1 = window.setTimeout(() => setPhase('reveal'), 120);
    const t2 = window.setTimeout(() => setPhase('idle'), 1100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [pathname]);

  return (
    <div className={`curtain curtain--${phase}`} aria-hidden="true">
      <div className="curtain__layer curtain__layer--accent" />
      <div className="curtain__layer curtain__layer--ink">
        <span className="curtain__path">→ {target}</span>
        <span className="curtain__title">{labelFor(target)}</span>
        <span className="curtain__meta">retrieving context…</span>
      </div>
    </div>
  );
}
