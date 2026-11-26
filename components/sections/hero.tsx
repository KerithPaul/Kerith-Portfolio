'use client';
import Link from 'next/link';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { site } from '@/lib/site';
import { useBooted } from '@/lib/runtime';
import { LatentField } from '@/components/fx/latent-field';
import { SplitReveal } from '@/components/fx/split-reveal';
import { Scramble } from '@/components/fx/scramble';
import { Magnetic } from '@/components/fx/motion-bits';

export function Hero() {
  const booted = useBooted();
  return (
    <section className={`hero ${booted ? 'is-in' : ''}`} data-cursor="hide">
      <LatentField className="hero__field" />
      <div className="hero__vignette" aria-hidden="true" />

      <div className="wrap hero__inner">
        <div className="hero__meta hero__fade" style={{ '--fd': '200ms' } as React.CSSProperties}>
          <Scramble text="[ AI ENGINEER ]" className="mono" />
          <Scramble text="GENERATIVE AI · RAG · AGENTS" className="mono hide-sm" />
          <Scramble text="17.3850° N, 78.4867° E" className="mono hide-md" />
        </div>

        <h1 className="hero__title">
          <SplitReveal as="span" className="hero__line" lines={['Kerith']} delay={150} stagger={55} />
          <span className="hero__row">
            <span className="hero__tag hero__fade" style={{ '--fd': '900ms' } as React.CSSProperties}>
              <i className="live-dot" /> {site.status}
            </span>
            <SplitReveal as="span" className="hero__line hero__line--right" lines={['Paul']} delay={420} stagger={55} />
          </span>
        </h1>

        <div className="hero__bottom">
          <p className="hero__lead hero__fade" style={{ '--fd': '700ms' } as React.CSSProperties}>
            I engineer intelligent systems that turn complex data and real-world problems into practical AI solutions. My work spans <em className="serif-accent">Agentic AI</em>, <em className="serif-accent">LLM-powered Application</em>, <em className="serif-accent">RAG pipelines</em> and document intelligence — combining Python, backend engineering, and modern AI architectures to build systems that go beyond prototypes and deliver real-world value.
          </p>
          <div className="hero__facts hero__fade" style={{ '--fd': '850ms' } as React.CSSProperties}>
            <dl>
              <div>
                <dt>Currently</dt>
                <dd>Open to AI Engineer roles</dd>
              </div>
              <div>
                <dt>Previously</dt>
                <dd>AI Engineer, LexFintech</dd>
              </div>
              <div>
                <dt>Based in</dt>
                <dd>{site.city}, India</dd>
              </div>
            </dl>
          </div>
          <div className="hero__ctas hero__fade" style={{ '--fd': '1000ms' } as React.CSSProperties}>
            <Magnetic>
              <Link href="/projects" className="pill-btn pill-btn--accent">
                Selected work <ArrowUpRight size={16} />
              </Link>
            </Magnetic>
            <Magnetic>
              <a href={site.resumePath} target="_blank" rel="noreferrer" className="pill-btn">
                Résumé <ArrowUpRight size={16} />
              </a>
            </Magnetic>
          </div>
        </div>

        <div className="hero__hint hero__fade" style={{ '--fd': '1300ms' } as React.CSSProperties}>
          <span className="hide-touch">Move your cursor — you are the query vector</span>
          <span className="show-touch">The query vector is retrieving its nearest neighbours</span>
          <ArrowDown size={14} className="hero__arrow" />
        </div>
      </div>
    </section>
  );
}
