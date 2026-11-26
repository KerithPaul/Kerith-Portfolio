import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { PageHero } from '@/components/sections/page-hero';
import { Reveal } from '@/components/fx/motion-bits';

export const metadata: Metadata = { title: 'Notes', robots: { index: false } };

const topics = [
  { title: 'Agentic AI engineering', body: 'Orchestration, tool design, state, retries and evaluation.' },
  { title: 'RAG systems', body: 'Retrieval quality, chunking, indexing and grounded generation.' },
  { title: 'Document intelligence', body: 'Parsing, OCR and the messy reality of real-world files.' },
];

// Not linked from the main navigation until the first article is published.
export default function Writing() {
  return (
    <>
      <PageHero index="—" label="Notes" lines={['Thinking in', { text: 'systems.', className: 'serif-line' }]}>
        <p>Technical notes on building AI applications. The first articles are in progress.</p>
      </PageHero>
      <section className="wrap principles">
        <div className="principles__grid">
          {topics.map((t, i) => (
            <Reveal key={t.title} className="principle" delay={i * 0.08}>
              <span className="principle__n">Soon</span>
              <h3>{t.title}</h3>
              <p>{t.body}</p>
            </Reveal>
          ))}
        </div>
        <p style={{ marginTop: 40 }}>
          <Link href="/contact" className="text-link">
            Suggest a topic <ArrowUpRight size={14} />
          </Link>
        </p>
      </section>
    </>
  );
}
