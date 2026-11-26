import type { Metadata } from 'next';
import { ArrowUpRight, FileText, Github, Linkedin, Mail } from 'lucide-react';
import { site } from '@/lib/site';
import { PageHero } from '@/components/sections/page-hero';
import { Reveal } from '@/components/fx/motion-bits';
import { ContactForm } from '@/components/sections/contact-form';
import { LocalTime } from '@/components/shell/live';

export const metadata: Metadata = {
  title: 'Contact',
  description: 'Contact Kerith Paul Perla, AI Engineer in Hyderabad — open to AI Engineer roles.',
};

export default function Contact() {
  const links = [
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: Linkedin, label: 'LinkedIn', value: 'kerith-paul-perla', href: site.linkedin },
    { icon: Github, label: 'GitHub', value: 'KerithPaul', href: site.github },
    { icon: FileText, label: 'Résumé', value: 'PDF · v3.2', href: site.resumePath },
  ];
  return (
    <>
      <PageHero index="05" label="Contact" lines={['Let’s build', { text: 'something useful.', className: 'serif-line' }]}>
        <p>
          I’m open to AI Engineer roles and interesting problems in LLM applications, RAG and agents. The fastest way to reach me is email — it’s{' '}
          <LocalTime seconds={false} /> in Hyderabad right now.
        </p>
      </PageHero>

      <section className="wrap contact">
        <ul className="contact__links">
          {links.map((l, i) => (
            <Reveal as="li" key={l.label} delay={i * 0.06}>
              <a href={l.href} target={l.href.startsWith('mailto') ? undefined : '_blank'} rel="noreferrer" className="contact__link" data-cursor="view" data-cursor-label="Open">
                <l.icon size={20} />
                <span className="contact__label">{l.label}</span>
                <span className="contact__value">{l.value}</span>
                <ArrowUpRight size={22} className="contact__arrow" />
              </a>
            </Reveal>
          ))}
        </ul>
        <Reveal className="contact__form-wrap" delay={0.15}>
          <ContactForm />
        </Reveal>
      </section>
    </>
  );
}
