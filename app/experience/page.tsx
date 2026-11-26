import type { Metadata } from 'next';
import { certifications, education, experience } from '@/lib/site';
import { PageHero } from '@/components/sections/page-hero';
import { Reveal } from '@/components/fx/motion-bits';
import { Timeline } from '@/components/sections/timeline';

export const metadata: Metadata = {
  title: 'Experience',
  description: 'Experience of Kerith Paul Perla — AI Engineer at LexFintech (Jul 2025 – Oct 2026), B.Tech 2021–2025, OCI Generative AI and CEH certified.',
};

export default function Experience() {
  return (
    <>
      <PageHero index="03" label="Experience" lines={['Experience', { text: '& growth.', className: 'serif-line' }]}>
        <p>Where I’ve worked, what I owned, and the foundations underneath it.</p>
      </PageHero>

      <section className="wrap xp">
        <Timeline>
          <article className="xp-item">
            <header className="xp-item__head">
              <div>
                <span className="mono xp-item__period">{experience.period}</span>
                <h2>{experience.company}</h2>
                <p className="serif-accent xp-item__role">{experience.role}</p>
              </div>
              <span className="xp-item__badge mono">16 months</span>
            </header>
            <ul className="xp-points">
              {experience.points.map((pt, i) => (
                <Reveal as="li" key={pt.tag} delay={i * 0.05}>
                  <span className="xp-points__tag mono">{pt.tag}</span>
                  <p>{pt.text}</p>
                </Reveal>
              ))}
            </ul>
          </article>

          <article className="xp-item">
            <header className="xp-item__head">
              <div>
                <span className="mono xp-item__period">{education.period}</span>
                <h2>{education.degree}</h2>
                <p className="serif-accent xp-item__role">{education.school}</p>
              </div>
              <span className="xp-item__badge mono">{education.grade}</span>
            </header>
          </article>

          <article className="xp-item">
            <header className="xp-item__head">
              <div>
                <span className="mono xp-item__period">Certifications</span>
                <h2>Credentials</h2>
              </div>
            </header>
            <ul className="xp-points">
              {certifications.map((c) => (
                <li key={c.name}>
                  <span className="xp-points__tag mono">{c.issuer}</span>
                  <p>{c.name}</p>
                </li>
              ))}
            </ul>
          </article>
        </Timeline>
      </section>
    </>
  );
}
