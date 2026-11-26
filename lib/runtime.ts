'use client';
import { useEffect, useState, useSyncExternalStore } from 'react';
import type Lenis from 'lenis';

export const EASE_OUT = [0.16, 1, 0.3, 1] as const; // expo-out
export const EASE_IN_OUT = [0.76, 0, 0.24, 1] as const;

/* ---------- boot state: the hero waits for the preloader to finish ---------- */
let booted = false;
const bootListeners = new Set<() => void>();

export function markBooted() {
  if (booted) return;
  booted = true;
  bootListeners.forEach((l) => l());
}

export function useBooted() {
  return useSyncExternalStore(
    (cb) => {
      bootListeners.add(cb);
      return () => bootListeners.delete(cb);
    },
    () => booted,
    () => false,
  );
}

/* ---------- shared Lenis instance ---------- */
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => (lenis = l);
export const getLenis = () => lenis;

export function scrollToTop(immediate = false) {
  if (lenis) lenis.scrollTo(0, { immediate, duration: 1.6 });
  else window.scrollTo({ top: 0, behavior: immediate ? 'auto' : 'smooth' });
}

/* ---------- media helpers ---------- */
export function useMedia(query: string, fallback = false) {
  const [match, setMatch] = useState(fallback);
  useEffect(() => {
    const m = window.matchMedia(query);
    const on = () => setMatch(m.matches);
    on();
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, [query]);
  return match;
}

export const useReducedMotion = () => useMedia('(prefers-reduced-motion: reduce)');
export const useFinePointer = () => useMedia('(hover: hover) and (pointer: fine)');
