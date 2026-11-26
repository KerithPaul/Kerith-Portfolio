'use client';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { site } from '@/lib/site';

/** No backend: composes an email in the visitor's mail client. */
export function ContactForm() {
  const [name, setName] = useState('');
  const [topic, setTopic] = useState('An AI Engineer role');
  const [msg, setMsg] = useState('');
  const topics = ['An AI Engineer role', 'A RAG / agents project', 'Something else'];

  const href = `mailto:${site.email}?subject=${encodeURIComponent(`${topic} — from ${name || 'your portfolio'}`)}&body=${encodeURIComponent(msg)}`;

  return (
    <form
      className="cform"
      onSubmit={(e) => {
        e.preventDefault();
        window.location.href = href;
      }}
    >
      <span className="eyebrow">( Compose )</span>
      <label className="cform__field">
        <span>Your name</span>
        <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ada Lovelace" autoComplete="name" />
      </label>
      <fieldset className="cform__topics">
        <legend>About</legend>
        {topics.map((t) => (
          <button type="button" key={t} className={t === topic ? 'is-on' : ''} onClick={() => setTopic(t)} aria-pressed={t === topic}>
            {t}
          </button>
        ))}
      </fieldset>
      <label className="cform__field">
        <span>Message</span>
        <textarea value={msg} onChange={(e) => setMsg(e.target.value)} rows={5} placeholder="Tell me about the problem, the team and the timeline." />
      </label>
      <button type="submit" className="pill-btn pill-btn--accent">
        Open in email app <ArrowUpRight size={16} />
      </button>
      <p className="cform__note mono">Opens your mail client with this pre-filled — nothing is stored or sent from this site.</p>
    </form>
  );
}
