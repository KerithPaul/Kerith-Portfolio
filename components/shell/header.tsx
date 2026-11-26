'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { nav, site } from '@/lib/site';
import { getLenis } from '@/lib/runtime';
import { LocalTime, useFps, useLcp, useScrollPct } from './live';

export const openPalette = () => window.dispatchEvent(new Event('kp:palette'));

function Hud() {
  const fps = useFps();
  const lcp = useLcp();
  const pct = useScrollPct();
  return (
    <div className="hud wrap" role="status" aria-label="Site telemetry">
      <span className="hud__chip">
        <i className="live-dot" /> KP<b>::</b>ONLINE
      </span>
      <span className="hud__chip">
        HYD<b>::</b>
        <LocalTime /> IST
      </span>
      <span className="hud__chip hide-sm">
        FPS<b>::</b>
        <span className="tabular">{fps ?? '--'}</span>
      </span>
      <span className="hud__chip hide-sm">
        LCP<b>::</b>
        <span className="tabular">{lcp == null ? '--' : `${(lcp / 1000).toFixed(2)}s`}</span>
      </span>
      <span className="hud__chip hide-md">
        SCROLL<b>::</b>
        <span className="tabular">{String(pct).padStart(3, '0')}%</span>
      </span>
      <span className="hud__chip hud__chip--accent">
        STATUS<b>::</b>
        {site.status.toUpperCase()}
      </span>
    </div>
  );
}

export function ThemeToggle() {
  const [theme, setTheme] = useState<'dark' | 'light'>('dark');
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    const sync = () => setTheme(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark');
    window.addEventListener('kp:theme', sync);
    return () => window.removeEventListener('kp:theme', sync);
  }, []);
  return (
    <button className="icon-btn" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>
      <span className={`theme-glyph theme-glyph--${theme}`} aria-hidden="true" />
    </button>
  );
}

export function toggleTheme() {
  const html = document.documentElement;
  const next = html.dataset.theme === 'light' ? 'dark' : 'light';
  html.classList.add('theme-switching');
  html.dataset.theme = next;
  try {
    localStorage.setItem('kp-theme', next);
  } catch {}
  window.dispatchEvent(new Event('kp:theme'));
  window.setTimeout(() => html.classList.remove('theme-switching'), 600);
}

function RollText({ text }: { text: string }) {
  return (
    <span className="roll" data-text={text}>
      <span>{text}</span>
    </span>
  );
}

export function Header() {
  const pathname = usePathname();
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    let last = window.scrollY;
    const on = () => {
      const y = window.scrollY;
      setScrolled(y > 40);
      if (Math.abs(y - last) > 6) {
        setHidden(y > last && y > 240);
        last = y;
      }
    };
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => setMenu(false), [pathname]);

  useEffect(() => {
    const lenis = getLenis();
    if (menu) lenis?.stop();
    else lenis?.start();
    document.documentElement.classList.toggle('menu-open', menu);
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setMenu(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [menu]);

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/');

  return (
    <>
      <header className={`site-header ${hidden && !menu ? 'is-hidden' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
        <Hud />
        <div className="bar wrap">
          <Link href="/" className="logo" aria-label="Kerith Paul — home">
            <span className="logo__mark">
              <span>K</span>
              <span>P</span>
            </span>
            <span className="logo__word">
              Kerith Paul
              <em>AI Engineer</em>
            </span>
          </Link>

          <nav className="bar__nav" aria-label="Primary">
            {nav.map((l, i) => (
              <Link key={l.href} href={l.href} className={`nav-link ${isActive(l.href) ? 'is-active' : ''}`}>
                <sup>{String(i + 1).padStart(2, '0')}</sup>
                <RollText text={l.label} />
              </Link>
            ))}
          </nav>

          <div className="bar__tools">
            <button className="kbd-btn" onClick={openPalette} aria-label="Open command palette">
              <span className="hide-sm">Search</span>
              <kbd>⌘K</kbd>
            </button>
            <ThemeToggle />
            <button className={`menu-btn ${menu ? 'is-open' : ''}`} onClick={() => setMenu((m) => !m)} aria-expanded={menu} aria-controls="menu-overlay" aria-label="Menu">
              <span />
              <span />
            </button>
          </div>
        </div>
      </header>

      <div id="menu-overlay" className={`menu ${menu ? 'is-open' : ''}`} aria-hidden={!menu}>
        <div className="menu__bg" />
        <nav className="menu__inner wrap" aria-label="Mobile">
          <span className="eyebrow">( Navigation )</span>
          <ul>
            {[{ href: '/', label: 'Index' }, ...nav].map((l, i) => (
              <li key={l.href} style={{ '--i': i } as React.CSSProperties}>
                <Link href={l.href} tabIndex={menu ? 0 : -1} className={isActive(l.href) && l.href !== '/' ? 'is-active' : ''}>
                  <sup>{String(i).padStart(2, '0')}</sup>
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="menu__foot">
            <a href={`mailto:${site.email}`} tabIndex={menu ? 0 : -1}>
              {site.email}
            </a>
            <span>
              HYD <LocalTime seconds={false} /> IST
            </span>
          </div>
        </nav>
      </div>
    </>
  );
}
