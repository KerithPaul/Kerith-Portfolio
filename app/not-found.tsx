import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export default function NotFound() {
  return (
    <section className="wrap nf">
      <span className="eyebrow">( 404 )</span>
      <h1 className="nf__title">
        0 relevant
        <br />
        <span className="serif-accent">chunks retrieved.</span>
      </h1>
      <p className="mono muted">score = 0.000 · this page isn’t in the index.</p>
      <Link href="/" className="pill-btn pill-btn--accent">
        Back to index <ArrowUpRight size={16} />
      </Link>
    </section>
  );
}
