'use client';
import Link from 'next/link';
import { useState } from 'react';
import { ArrowUpRight, ArrowUp } from 'lucide-react';
import { nav, site } from '@/lib/site';
import { scrollToTop } from '@/lib/runtime';
import { Magnetic } from '@/components/fx/motion-bits';
import { SplitReveal } from '@/components/fx/split-reveal';
import { LocalTime } from './live';

export function Footer() {
  const [copied, setCopied] = useState(false);
  const copy = () => {
    navigator.clipboard?.writeText(site.email).then(() => {
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    });
  };

  return (
    <footer className="footer">
      <div className="wrap">
        <div className="footer__cta">
          <span className="eyebrow">( Next step )</span>
          <SplitReveal
            as="h2"
            className="footer__title"
            lines={['Have an AI problem', { text: 'worth solving?', className: 'serif-line' }]}
            stagger={18}
          />
          <div className="footer__actions">
            <Magnetic strength={0.4}>
              <Link href="/contact" className="blob-btn" data-cursor="hide">
                <span>Let’s talk</span>
                <ArrowUpRight size={22} />
              </Link>
            </Magnetic>
            <button className="footer__email" onClick={copy} data-cursor="view" data-cursor-label={copied ? 'Copied' : 'Copy'}>
              <span className="footer__email-text">{site.email}</span>
              <span className="footer__email-state">{copied ? '✓ copied' : 'click to copy'}</span>
            </button>
          </div>
        </div>

        <div className="footer__grid">
          <div>
            <span className="eyebrow">Pages</span>
            <ul>
              <li>
                <Link href="/">Index</Link>
              </li>
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href}>{n.label}</Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <span className="eyebrow">Elsewhere</span>
            <ul>
              <li>
                <a href={site.github} target="_blank" rel="noreferrer">
                  GitHub <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a href={site.linkedin} target="_blank" rel="noreferrer">
                  LinkedIn <ArrowUpRight size={13} />
                </a>
              </li>
              <li>
                <a href={site.resumePath} target="_blank" rel="noreferrer">
                  Résumé (PDF) <ArrowUpRight size={13} />
                </a>
              </li>
            </ul>
          </div>
          <div>
            <span className="eyebrow">Local time</span>
            <p className="footer__time">
              <LocalTime /> <small>IST</small>
            </p>
            <p className="muted">{site.location}</p>
          </div>
          <div className="footer__top">
            <button onClick={() => scrollToTop()} className="icon-btn icon-btn--lg" aria-label="Back to top">
              <ArrowUp size={20} />
            </button>
          </div>
        </div>
      </div>

      <SplitReveal as="div" className="footer__giant" lines={['Kerith Paul']} stagger={45} />

      <div className="wrap footer__legal">
        <span>© {new Date().getFullYear()} Kerith Paul Perla</span>
        <span className="hide-sm">Next.js · Framer Motion · Lenis · Canvas 2D</span>
        <span>Designed & built in Hyderabad</span>
      </div>
    </footer>
  );
}
