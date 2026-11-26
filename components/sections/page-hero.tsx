import type { ReactNode } from 'react';
import { SplitReveal } from '@/components/fx/split-reveal';
import { Scramble } from '@/components/fx/scramble';
import { Reveal } from '@/components/fx/motion-bits';

type Line = string | { text: string; className?: string };

export function PageHero({ index, label, lines, children }: { index: string; label: string; lines: Line[]; children?: ReactNode }) {
  return (
    <section className="page-hero wrap">
      <div className="page-hero__meta">
        <Scramble text={`( ${index} ) — ${label}`} className="eyebrow" />
        <span className="line-grow" aria-hidden="true" />
      </div>
      <SplitReveal as="h1" className="page-hero__title" lines={lines} stagger={20} delay={100} />
      {children && (
        <Reveal className="page-hero__intro" delay={0.5}>
          {children}
        </Reveal>
      )}
    </section>
  );
}
