'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import { nav, projects, site } from '@/lib/site';
import { getLenis } from '@/lib/runtime';
import { navigate } from './page-transition';
import { toggleTheme } from './header';

type Item = { id: string; group: string; label: string; hint: string; keywords?: string; run: () => void };

export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState('');
  const [active, setActive] = useState(0);
  const [toast, setToast] = useState('');
  const input = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLUListElement>(null);

  const items = useMemo<Item[]>(() => {
    const go = (href: string) => () => navigate(href);
    const ext = (href: string) => () => window.open(href, '_blank', 'noopener,noreferrer');
    return [
      { id: 'home', group: 'Pages', label: 'Index', hint: '/', run: go('/') },
      ...nav.map((n) => ({ id: n.href, group: 'Pages', label: n.label, hint: n.href, run: go(n.href) })),
      ...projects.map((p) => ({
        id: p.slug,
        group: 'Systems',
        label: p.title,
        hint: p.kind,
        keywords: [...p.tags, ...p.stack].join(' '),
        run: go(`/projects/${p.slug}`),
      })),
      {
        id: 'copy',
        group: 'Actions',
        label: 'Copy email address',
        hint: site.email,
        run: () => {
          navigator.clipboard?.writeText(site.email).then(() => setToast('Email copied to clipboard'));
        },
      },
      { id: 'resume', group: 'Actions', label: 'Open résumé (PDF)', hint: 'resume.pdf', run: ext(site.resumePath) },
      { id: 'theme', group: 'Actions', label: 'Toggle light / dark theme', hint: 'T', run: toggleTheme },
      { id: 'gh', group: 'Elsewhere', label: 'GitHub', hint: 'github.com/KerithPaul', run: ext(site.github) },
      { id: 'li', group: 'Elsewhere', label: 'LinkedIn', hint: 'linkedin.com/in/kerith-paul-perla', run: ext(site.linkedin) },
    ];
  }, []);

  const filtered = useMemo(() => {
    const s = q.trim().toLowerCase();
    if (!s) return items;
    return items.filter((i) => `${i.label} ${i.hint} ${i.group} ${i.keywords ?? ''}`.toLowerCase().includes(s));
  }, [q, items]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    const onOpen = () => setOpen(true);
    window.addEventListener('keydown', onKey);
    window.addEventListener('kp:palette', onOpen);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('kp:palette', onOpen);
    };
  }, []);

  useEffect(() => {
    const lenis = getLenis();
    if (open) {
      lenis?.stop();
      setQ('');
      setActive(0);
      window.setTimeout(() => input.current?.focus(), 30);
    } else lenis?.start();
  }, [open]);

  useEffect(() => setActive(0), [q]);
  useEffect(() => {
    listRef.current?.querySelector('[data-active="true"]')?.scrollIntoView({ block: 'nearest' });
  }, [active]);
  useEffect(() => {
    if (!toast) return;
    const t = window.setTimeout(() => setToast(''), 2200);
    return () => window.clearTimeout(t);
  }, [toast]);

  const choose = (item?: Item) => {
    if (!item) return;
    setOpen(false);
    item.run();
  };

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActive((a) => Math.min(filtered.length - 1, a + 1));
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActive((a) => Math.max(0, a - 1));
    } else if (e.key === 'Enter') {
      e.preventDefault();
      choose(filtered[active]);
    } else if (e.key === 'Escape') setOpen(false);
  };

  let lastGroup = '';
  return (
    <>
      <div className={`palette ${open ? 'is-open' : ''}`} aria-hidden={!open}>
        <div className="palette__scrim" onClick={() => setOpen(false)} />
        <div className="palette__box" role="dialog" aria-modal="true" aria-label="Command palette" onKeyDown={onKeyDown}>
          <div className="palette__search">
            <span className="palette__prompt">&gt;</span>
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Jump to a page, system or action…"
              aria-label="Search commands"
              tabIndex={open ? 0 : -1}
            />
            <kbd>esc</kbd>
          </div>
          <ul className="palette__list" ref={listRef} role="listbox" data-lenis-prevent>
            {filtered.length === 0 && <li className="palette__empty">No results. Try “rag”, “contact” or “resume”.</li>}
            {filtered.map((item, i) => {
              const head = item.group !== lastGroup ? item.group : null;
              lastGroup = item.group;
              return (
                <li key={item.id} role="presentation">
                  {head && <span className="palette__group">{head}</span>}
                  <button
                    role="option"
                    aria-selected={i === active}
                    data-active={i === active}
                    className="palette__item"
                    onMouseMove={() => setActive(i)}
                    onClick={() => choose(item)}
                    tabIndex={-1}
                  >
                    <span>{item.label}</span>
                    <span className="palette__hint">{item.hint}</span>
                  </button>
                </li>
              );
            })}
          </ul>
          <div className="palette__foot">
            <span>
              <kbd>↑</kbd>
              <kbd>↓</kbd> navigate
            </span>
            <span>
              <kbd>↵</kbd> select
            </span>
            <span>
              <kbd>esc</kbd> close
            </span>
          </div>
        </div>
      </div>
      <div className={`toast ${toast ? 'is-on' : ''}`} role="status">
        {toast}
      </div>
    </>
  );
}
