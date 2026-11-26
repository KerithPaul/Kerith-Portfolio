import type { Metadata } from 'next';
import { projects, skillGroups } from '@/lib/site';
import { PageHero } from '@/components/sections/page-hero';
import { Reveal, VelocityMarquee } from '@/components/fx/motion-bits';

export const metadata: Metadata = {
  title: 'Tech Stack & Expertise | Kerith Paul Perla',
  description: 'Explore the technologies and tools I use to engineer AI systems, including Agentic AI, LLMs, RAG, LangChain, LangGraph, Python, FastAPI, Qdrant, Neo4j and Docker.',
};

// Where each tool shows up in real work — used to annotate chips.
function usedIn(item: string) {
  const key = item.toLowerCase().split(' ')[0].replace(/[()]/g, '');
  return projects.filter((p) => p.stack.some((s) => s.toLowerCase().includes(key)) || p.tags.some((t) => t.toLowerCase().includes(key))).map((p) => p.title);
}

export default function Skills() {
  return (
    <>
      <PageHero index="04" label="Stack" lines={['Tools are useful.', { text: 'Systems are the skill.', className: 'serif-line' }]}>
        <p>The technologies I use, grouped the way they show up in real systems. Hover a tool to see where I’ve used it.</p>
      </PageHero>

      <section className="wrap stack">
        {skillGroups.map((g, i) => (
          <Reveal key={g.title} className="stack__row">
            <div className="stack__head">
              <span className="mono">{String(i + 1).padStart(2, '0')}</span>
              <h2>{g.title}</h2>
              <span className="mono muted">{g.items.length} items</span>
            </div>
            <ul className="stack__chips">
              {g.items.map((it) => {
                const used = usedIn(it);
                return (
                  <li key={it} className={used.length ? 'has-use' : ''}>
                    <span>{it}</span>
                    {used.length > 0 && <span className="stack__tip">{used.join(' · ')}</span>}
                  </li>
                );
              })}
            </ul>
          </Reveal>
        ))}
      </section>

      <VelocityMarquee words={['Python', 'Agentic AI', 'LangGraph', 'VectorDB', 'FastAPI', 'Neo4j', 'Pydantic', 'RAG Systems', 'LLM Engineering', 'NestJS', 'Docker', 'Knowledge Graphs']} />
    </>
  );
}
