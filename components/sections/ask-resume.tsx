'use client';
import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { BM25, corpus, highlight, search, tokenize, type Hit } from '@/lib/rag';
import { EASE_OUT } from '@/lib/runtime';

const SUGGESTIONS = ['Has he built RAG pipelines?', 'LangGraph agents', 'OCR and documents', 'Docker and deployment', 'JWT authentication', 'Certifications'];

type Run = { query: string; tokens: string[]; hits: Hit[]; ms: number };

/** A real lexical retriever over the résumé, running client-side. */
export function AskResume() {
  const [q, setQ] = useState('');
  const [run, setRun] = useState<Run | null>(null);
  const top = run?.hits[0]?.score ?? 1;

  const ask = (query: string) => {
    const t0 = performance.now();
    const hits = search(query, 3);
    const ms = performance.now() - t0;
    setRun({ query, tokens: Array.from(new Set(tokenize(query))), hits, ms });
  };

  const placeholder = useMemo(() => 'Ask about my experience… e.g. “vector databases”', []);

  return (
    <section className="ask wrap" id="ask">
      <div className="ask__head">
        <span className="eyebrow">( 04 ) — Live demo</span>
        <h2 className="display">
          Ask my <span className="serif-accent">résumé.</span>
        </h2>
        <p className="muted">
          Not a chatbot, and nothing here is generated. This is a real BM25 retriever (k1 {BM25.k1}, b {BM25.b}) over {corpus.length} chunks of my résumé,
          running in your browser. It tokenises your query, scores every chunk and returns the top-3 passages with their scores.
        </p>
      </div>

      <div className="ask__console">
        <div className="ask__bar">
          <span className="dots" aria-hidden="true">
            <i />
            <i />
            <i />
          </span>
          <span className="mono">retriever://kerith-resume — bm25</span>
        </div>
        <form
          className="ask__form"
          onSubmit={(e) => {
            e.preventDefault();
            if (q.trim()) ask(q);
          }}
        >
          <label htmlFor="ask-input" className="ask__prompt">
            &gt;
          </label>
          <input id="ask-input" value={q} onChange={(e) => setQ(e.target.value)} placeholder={placeholder} autoComplete="off" />
          <button type="submit" className="pill-btn pill-btn--accent pill-btn--sm" disabled={!q.trim()}>
            Retrieve
          </button>
        </form>
        <div className="ask__chips">
          {SUGGESTIONS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => {
                setQ(s);
                ask(s);
              }}
            >
              {s}
            </button>
          ))}
        </div>

        <div className="ask__out" aria-live="polite">
          {!run && <p className="ask__idle mono">Waiting for a query_</p>}
          {run && (
            <>
              <div className="ask__trace mono">
                <span>
                  tokens → [{run.tokens.map((t) => `"${t}"`).join(', ') || '∅'}]
                </span>
                <span>
                  scored {corpus.length} chunks in {run.ms < 0.1 ? '<0.1' : run.ms.toFixed(2)} ms · top-k = 3
                </span>
              </div>
              <AnimatePresence mode="popLayout">
                {run.hits.length === 0 ? (
                  <motion.p key="empty" className="ask__empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    No chunk scored above 0 for “{run.query}”. Lexical retrieval needs overlapping terms — try “RAG”, “LangGraph”, “OCR” or “Docker”.
                  </motion.p>
                ) : (
                  run.hits.map((h, i) => (
                    <motion.article
                      key={`${run.query}-${h.id}`}
                      className="hit"
                      initial={{ opacity: 0, y: 24 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.7, ease: EASE_OUT, delay: i * 0.12 }}
                    >
                      <div className="hit__meta">
                        <span className="hit__rank">#{i + 1}</span>
                        <span className="hit__src">{h.source}</span>
                        <span className="hit__score tabular">{h.score.toFixed(3)}</span>
                      </div>
                      <div className="hit__bar">
                        <motion.span
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: h.score / top }}
                          transition={{ duration: 1, ease: EASE_OUT, delay: 0.2 + i * 0.12 }}
                        />
                      </div>
                      <p>
                        {highlight(h.text, h.matched).map((part, j) => (part.hit ? <mark key={j}>{part.t}</mark> : <span key={j}>{part.t}</span>))}
                      </p>
                    </motion.article>
                  ))
                )}
              </AnimatePresence>
            </>
          )}
        </div>
      </div>
    </section>
  );
}
