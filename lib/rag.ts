// A tiny, real BM25 retriever that runs in the browser over résumé chunks.
// No LLM is involved — results are ranked passages, shown with their scores.
import { certifications, education, experience, projects, site, skillGroups } from './site';

export type Chunk = { id: string; source: string; text: string };
export type Hit = Chunk & { score: number; matched: string[] };

const STOP = new Set(
  'a an and are as at be by can do does for from has have he his how i in into is it its me my of on or that the their them this to was what when where which who why will with you your about any did kerith paul perla work worked done ever know knows experience use used using'.split(' '),
);

// Light normalisation so "agents"/"agent", "built"/"build" and "embeddings"/"embedding" match.
function stem(w: string) {
  if (w.length > 5 && w.endsWith('ing')) return w.slice(0, -3);
  if (w.length > 4 && w.endsWith('ies')) return w.slice(0, -3) + 'y';
  if (w.length > 4 && w.endsWith('es') && !w.endsWith('ses')) return w.slice(0, -1);
  if (w.length > 3 && w.endsWith('s') && !w.endsWith('ss')) return w.slice(0, -1);
  if (w.length > 4 && w.endsWith('ed')) return w.slice(0, -2);
  return w;
}

export function tokenize(text: string): string[] {
  return (text.toLowerCase().match(/[a-z0-9]+(?:[.-][a-z0-9]+)*/g) ?? [])
    .filter((t) => !STOP.has(t))
    .map(stem);
}

export const corpus: Chunk[] = [
  { id: 'summary', source: 'Summary', text: `AI Engineer and AI application developer with 1+ year of experience building production Generative AI applications: LLM multi-agent workflows (LangChain, LangGraph), Retrieval-Augmented Generation (RAG) pipelines with structured outputs, and OCR-based document intelligence in Python and FastAPI. Also built microservices backends with JWT/RBAC, deployed on Linux with Docker.` },
  ...experience.points.map((p, i) => ({ id: `exp-${i}`, source: `${experience.company} · ${p.tag}`, text: p.text })),
  ...projects
    .filter((p) => p.origin === 'Open source')
    .flatMap((p) => p.highlights.map((h, i) => ({ id: `${p.slug}-${i}`, source: `${p.title} · ${h.title}`, text: `${h.body} Tech: ${p.stack.join(', ')}.` }))),
  ...skillGroups.map((g, i) => ({ id: `skills-${i}`, source: `Skills · ${g.title}`, text: g.items.join(', ') })),
  { id: 'education', source: 'Education', text: `${education.degree} at ${education.school}, ${education.period}, ${education.grade}. Graduated computer science engineering degree, college, university.` },
  { id: 'certs', source: 'Certifications', text: certifications.map((c) => `${c.name} (${c.issuer})`).join('. ') + '. Certified, certificate, certification, security, ethical hacking, cloud.' },
  { id: 'contact', source: 'Contact', text: `Based in ${site.location}. Email ${site.email}. ${site.status}. Available, hiring, location, contact, reach, relocate, remote.` },
];

type Index = { docs: string[][]; df: Map<string, number>; avgdl: number };

let index: Index | null = null;
function getIndex(): Index {
  if (index) return index;
  const docs = corpus.map((c) => tokenize(`${c.source} ${c.text}`));
  const df = new Map<string, number>();
  docs.forEach((d) => new Set(d).forEach((t) => df.set(t, (df.get(t) ?? 0) + 1)));
  const avgdl = docs.reduce((s, d) => s + d.length, 0) / docs.length;
  index = { docs, df, avgdl };
  return index;
}

export const BM25 = { k1: 1.5, b: 0.75 };

export function search(query: string, k = 3): Hit[] {
  const { docs, df, avgdl } = getIndex();
  const q = Array.from(new Set(tokenize(query)));
  if (!q.length) return [];
  const N = docs.length;
  const hits: Hit[] = docs.map((doc, i) => {
    let score = 0;
    const matched: string[] = [];
    for (const term of q) {
      const tf = doc.filter((t) => t === term).length;
      if (!tf) continue;
      const n = df.get(term) ?? 0;
      const idf = Math.log(1 + (N - n + 0.5) / (n + 0.5));
      score += idf * ((tf * (BM25.k1 + 1)) / (tf + BM25.k1 * (1 - BM25.b + (BM25.b * doc.length) / avgdl)));
      matched.push(term);
    }
    return { ...corpus[i], score, matched };
  });
  return hits.filter((h) => h.score > 0).sort((a, b) => b.score - a.score).slice(0, k);
}

/** Wrap matched query terms in <mark> by comparing stems word-by-word. */
export function highlight(text: string, matched: string[]): { t: string; hit: boolean }[] {
  const set = new Set(matched);
  return text.split(/(\s+)/).map((part) => {
    const toks = tokenize(part);
    return { t: part, hit: toks.length > 0 && toks.some((x) => set.has(x)) };
  });
}
