import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { experience, marqueeWords, projects, site } from '@/lib/site';
import { Hero } from '@/components/sections/hero';
import { ProjectList } from '@/components/sections/project-list';
import { Capabilities } from '@/components/sections/capabilities';
import { AskResume } from '@/components/sections/ask-resume';
import { VelocityMarquee, Counter, Reveal, Magnetic } from '@/components/fx/motion-bits';
import { ScrollWords } from '@/components/fx/scroll-words';
import { SplitReveal } from '@/components/fx/split-reveal';
import { AsciiPortrait } from '@/components/fx/ascii-portrait';

export default function Home() {
  return (
    <>
      <Hero />
      <VelocityMarquee words={marqueeWords} />

      {/* ---------------------------------------------------------- 01 Intro */}
      <section className="intro wrap">
        <div className="intro__text">
          <span className="eyebrow">( 01 ) — Hello</span>
          <ScrollWords
            className="intro__words"
            text="I'm Kerith — an AI engineer focused on turning ideas into *production-ready* AI systems. Over the past year, I've worked across generative AI, agentic workflows, RAG architectures and document intelligence. I enjoy *designing* intelligent systems, *engineering* the backend that powers them, and taking them *beyond* *prototypes* with Python, FastAPI and Docker."
          />
          <div className="stats">
            <Reveal className="stat">
              <strong>
                <Counter to={1} />
                <sup>+</sup>
              </strong>
              <span>Year building production GenAI</span>
            </Reveal>
            <Reveal className="stat" delay={0.08}>
              <strong>
                <Counter to={projects.length} />
              </strong>
              <span>Systems designed & built</span>
            </Reveal>
            <Reveal className="stat" delay={0.16}>
              <strong>
                <Counter to={7} />
              </strong>
              <span>Agents in OptimizerOS</span>
            </Reveal>
            <Reveal className="stat" delay={0.24}>
              <strong>
                <Counter to={2} />
              </strong>
              <span>Certifications (OCI GenAI, CEH)</span>
            </Reveal>
          </div>
        </div>
        <Reveal className="intro__portrait" y={60}>
          <AsciiPortrait src={site.portrait} alt="Portrait of Kerith Paul Perla" />
        </Reveal>
      </section>

      {/* --------------------------------------------------------- 02 Work */}
      <section className="work wrap" id="work">
        <div className="section-head">
          <span className="eyebrow">( 02 ) — Selected systems</span>
          <SplitReveal as="h2" className="display" lines={['Things I’ve', { text: 'shipped & built.', className: 'serif-line' }]} stagger={16} />
          <p className="muted section-head__aside">
            Two open-source systems and four I built as an AI Engineer at LexFintech. Each opens into a case study with its architecture.
          </p>
        </div>
        <ProjectList items={projects} />
      </section>

      <Capabilities />

      <AskResume />

      {/* --------------------------------------------------- 05 Experience */}
      <section className="xp-teaser wrap">
        <span className="eyebrow">( 05 ) — Experience</span>
        <Link href="/experience" className="xp-teaser__row" data-cursor="view" data-cursor-label="Read">
          <span className="xp-teaser__co">{experience.company}</span>
          <span className="xp-teaser__role">
            <span className="serif-accent">{experience.role}</span>
            <span className="mono">{experience.period}</span>
          </span>
          <span className="xp-teaser__list">
            {experience.points.map((p) => (
              <span key={p.tag}>{p.tag}</span>
            ))}
          </span>
          <Magnetic className="xp-teaser__go">
            <span className="icon-btn icon-btn--lg">
              <ArrowUpRight size={22} />
            </span>
          </Magnetic>
        </Link>
      </section>
    </>
  );
}
