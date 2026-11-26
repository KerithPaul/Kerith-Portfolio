import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { ArrowLeft, ArrowUpRight, Github } from 'lucide-react';
import { projects } from '@/lib/site';
import { SplitReveal } from '@/components/fx/split-reveal';
import { Scramble } from '@/components/fx/scramble';
import { Pipeline } from '@/components/fx/pipeline';
import { Reveal, Magnetic } from '@/components/fx/motion-bits';

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const p = projects.find((x) => x.slug === slug);
  if (!p) return {};
  return { title: p.title, description: p.summary };
}

export default async function ProjectDetail({ params }: Params) {
  const { slug } = await params;
  const index = projects.findIndex((x) => x.slug === slug);
  if (index < 0) notFound();
  const p = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <>
      <section className="case-hero wrap">
        <div className="case-hero__top">
          <Link href="/projects" className="back-link">
            <ArrowLeft size={14} /> All work
          </Link>
          <Scramble text={`CASE ${String(index + 1).padStart(2, '0')} / ${String(projects.length).padStart(2, '0')}`} className="mono" />
        </div>
        <Scramble text={p.kind.toUpperCase()} className="eyebrow case-hero__kind" />
        <SplitReveal as="h1" className="case-hero__title" lines={[p.title]} stagger={30} delay={80} />
        <Reveal className="case-hero__grid" delay={0.4}>
          <p className="case-hero__intro">{p.intro}</p>
          <dl className="case-hero__meta">
            <div>
              <dt>Context</dt>
              <dd>{p.origin === 'LexFintech' ? 'AI Engineer @ LexFintech (proprietary)' : 'Open-source project'}</dd>
            </div>
            <div>
              <dt>Stack</dt>
              <dd>{p.stack.join(' · ')}</dd>
            </div>
            {p.repo && (
              <div>
                <dt>Source</dt>
                <dd>
                  <a href={p.repo} target="_blank" rel="noreferrer" className="text-link">
                    <Github size={14} /> {p.repo.replace('https://', '')} <ArrowUpRight size={13} />
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </Reveal>
      </section>

      <section className="wrap case-facts">
        {p.facts.map((f, i) => (
          <Reveal key={f.label} className="fact" delay={i * 0.08}>
            <strong>{f.value}</strong>
            <span>{f.label}</span>
          </Reveal>
        ))}
      </section>

      <section className="wrap case-arch">
        <Reveal>
          <span className="eyebrow">( Architecture )</span>
        </Reveal>
        <Pipeline stages={p.pipeline} title={`${p.title} — system flow`} />
      </section>

      <section className="wrap case-body">
        <Reveal className="case-body__side">
          <span className="eyebrow">( What I built )</span>
          <p className="muted">{p.summary}</p>
        </Reveal>
        <ol className="case-points">
          {p.highlights.map((h, i) => (
            <Reveal as="li" key={h.title} delay={i * 0.06} className="case-point">
              <span className="case-point__n">{String(i + 1).padStart(2, '0')}</span>
              <div>
                <h3>{h.title}</h3>
                <p>{h.body}</p>
              </div>
            </Reveal>
          ))}
        </ol>
      </section>

      <section className="wrap">
        <Link href={`/projects/${next.slug}`} className="next-link" data-cursor="view" data-cursor-label="Next">
          <span className="eyebrow">Next system</span>
          <span className="next-link__title">
            {next.title}
            <Magnetic>
              <ArrowUpRight size={56} />
            </Magnetic>
          </span>
          <span className="muted">{next.kind}</span>
        </Link>
      </section>
    </>
  );
}
