import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { certifications, education, site } from '@/lib/site';
import { PageHero } from '@/components/sections/page-hero';
import { Reveal } from '@/components/fx/motion-bits';
import { ScrollWords } from '@/components/fx/scroll-words';
import { ParallaxImage } from '@/components/fx/parallax-image';

export const metadata: Metadata = {
  title: 'About',
  description: 'About Kerith Paul Perla — AI Engineer in Hyderabad working on LLM agents, RAG and document intelligence.',
};

const principles = [
  { title: 'More than a model call', body: 'A useful AI system needs more than a model. It needs reliable data pipelines, well-defined interfaces, evaluation, failure handling and a clear purpose. The model is just one component.' },
  { title: 'Grounded by default', body: 'Answers should be grounded in retrieved evidence, with citations for traceability and schema-validated outputs for predictable downstream processing.' },
  { title: 'Swappable parts', body: 'Models and infrastructure should be replaceable. Provider abstractions such as LLMClient and EmbeddingClient let me switch vendors, models or local runtimes without rewriting the core pipeline.' },
  { title: 'Safe to change', body: 'Agent actions need controlled execution, verification and recovery paths. Sandboxed validation and rollback mechanisms help ensure changes are tested, traceable and recoverable.' },
];

export default function About() {
  return (
    <>
      <PageHero index="01" label="About" lines={['Engineer by curiosity.', { text: 'Builder by choice.', className: 'serif-line' }]}>
        <p>
          I'm Kerith Paul Perla, an AI Engineer based in {site.city}. I engineer intelligent systems powered by LLMs — from agentic workflows and RAG architectures to document intelligence — and build the backend infrastructure that takes them from prototypes to production.
        </p>
      </PageHero>

      <section className="about wrap">
        <div className="about__media">
          <ParallaxImage>
            <Image src={site.portrait} alt="Kerith Paul Perla" width={800} height={800} priority sizes="(max-width: 900px) 100vw, 40vw" />
          </ParallaxImage>
          <div className="about__caption mono">
            <span>FIG. 01 — Kerith Paul Perla</span>
            <span>{site.location}</span>
          </div>
        </div>
        <div className="about__body">
          <ScrollWords
            className="about__lede"
            text="I graduated with a B.Tech in 2025 and began my journey in *applied* AI engineering at LexFintech. Since then, I've worked on LLM-powered applications, structured RAG pipelines, multi-agent workflows with LangGraph, OCR-driven document intelligence and the backend systems that bring these capabilities together."
          />
          <Reveal>
            <p>
              Beyond my professional work, I build independent AI systems that explore more advanced architectures. <Link className="text-link" href="/projects/optimizeros">OptimizerOS</Link> is a multi-agent platform featuring a GraphRAG-based evidence layer and sandboxed rollback. <Link className="text-link" href="/projects/knowledge-intelligence">Knowledge Intelligence</Link> is a production-oriented RAG system designed to make technical documentation searchable, contextual and accessible.
            </p>
          </Reveal>
          <Reveal>
            <p>
              What connects all my work is a focus on turning promising prototypes into reliable software — systems that are grounded in evidence, observable in execution and designed to evolve safely as real users, data and complexity enter the picture.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="principles wrap">
        <span className="eyebrow">( How I work )</span>
        <div className="principles__grid">
          {principles.map((p, i) => (
            <Reveal key={p.title} className="principle" delay={i * 0.08}>
              <span className="principle__n">{String(i + 1).padStart(2, '0')}</span>
              <h3>{p.title}</h3>
              <p>{p.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="creds wrap">
        <Reveal className="cred">
          <span className="eyebrow">Education</span>
          <h3>{education.degree}</h3>
          <p>{education.school}</p>
          <div className="cred__meta mono">
            <span>{education.period}</span>
            <span>{education.grade}</span>
          </div>
        </Reveal>
        <Reveal className="cred" delay={0.1}>
          <span className="eyebrow">Certifications</span>
          <ul>
            {certifications.map((c) => (
              <li key={c.name}>
                <h3>{c.name}</h3>
                <span className="mono">{c.issuer}</span>
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      <section className="wrap about__next">
        <Link href="/projects" className="next-link" data-cursor="view" data-cursor-label="Go">
          <span className="eyebrow">Next</span>
          <span className="next-link__title">
            See the work <ArrowUpRight size={48} />
          </span>
        </Link>
      </section>
    </>
  );
}
