import type { Metadata } from 'next';
import { projects } from '@/lib/site';
import { PageHero } from '@/components/sections/page-hero';
import { ProjectList } from '@/components/sections/project-list';
import { Pipeline } from '@/components/fx/pipeline';
import { Reveal } from '@/components/fx/motion-bits';

export const metadata: Metadata = {
  title: 'Work',
  description: 'Selected systems by Kerith Paul Perla: OptimizerOS and Knowledge Intelligence.',
};

export default function Projects() {
  return (
    <>
      <PageHero index="02" label="Work" lines={['Selected', { text: 'systems.', className: 'serif-line' }]}>
        <p>
          Agents, retrieval pipelines and the platforms around them. Two open-source systems, built end to end.
        </p>
      </PageHero>
      <section className="wrap work work--page">
        <ProjectList items={projects} />
      </section>
      <section className="wrap work-arch">
        <Reveal>
          <span className="eyebrow">( Flagship architecture )</span>
          <h2 className="display">
            OptimizerOS, <span className="serif-accent">end to end.</span>
          </h2>
        </Reveal>
        <Pipeline stages={projects[0].pipeline} title="OptimizerOS — from ingestion to verified, reversible change" />
      </section>
    </>
  );
}
