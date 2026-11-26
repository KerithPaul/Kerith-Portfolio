import type { Metadata, Viewport } from 'next';
import { Geist, Geist_Mono, Instrument_Serif } from 'next/font/google';
import './globals.css';
import { site } from '@/lib/site';
import { Header } from '@/components/shell/header';
import { Footer } from '@/components/shell/footer';
import { Preloader } from '@/components/shell/preloader';
import { Cursor } from '@/components/shell/cursor';
import { SmoothScroll } from '@/components/shell/smooth-scroll';
import { PageTransition } from '@/components/shell/page-transition';
import { CommandPalette } from '@/components/shell/command-palette';

const sans = Geist({ subsets: ['latin'], variable: '--font-sans', display: 'swap' });
const mono = Geist_Mono({ subsets: ['latin'], variable: '--font-mono', display: 'swap' });
const serif = Instrument_Serif({ subsets: ['latin'], weight: '400', style: ['normal', 'italic'], variable: '--font-serif', display: 'swap' });

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: `${site.name} — AI Engineer`, template: `%s — ${site.shortName}` },
  description: site.description,
  keywords: ['AI Engineer', 'Generative AI', 'LLM', 'RAG', 'LangGraph', 'LangChain', 'Agents', 'FastAPI', 'Hyderabad', 'Kerith Paul Perla'],
  authors: [{ name: site.name, url: site.github }],
  openGraph: {
    title: `${site.name} — AI Engineer`,
    description: site.description,
    type: 'website',
    images: [{ url: site.portrait, width: 800, height: 800, alt: site.name }],
  },
  twitter: { card: 'summary', title: `${site.name} — AI Engineer`, description: site.description, images: [site.portrait] },
};

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: dark)', color: '#0a0a0b' },
    { media: '(prefers-color-scheme: light)', color: '#eeeae3' },
  ],
};

// Runs before paint: restores theme and skips the preloader on repeat visits this session.
const bootScript = `(function(){var d=document.documentElement;try{var t=localStorage.getItem('kp-theme');d.dataset.theme=t==='light'?'light':'dark';if(sessionStorage.getItem('kp-booted'))d.classList.add('is-booted');}catch(e){d.dataset.theme='dark';}})();`;

const personLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  jobTitle: site.role,
  email: `mailto:${site.email}`,
  address: { '@type': 'PostalAddress', addressLocality: 'Hyderabad', addressRegion: 'Telangana', addressCountry: 'IN' },
  alumniOf: 'DVR & Dr. HS MIC College of Technology',
  knowsAbout: ['Generative AI', 'Large Language Models', 'Retrieval-Augmented Generation', 'LangGraph', 'Multi-agent systems', 'FastAPI', 'OCR'],
  sameAs: [site.github, site.linkedin],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="dark" suppressHydrationWarning className={`${sans.variable} ${mono.variable} ${serif.variable}`}>
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personLd) }} />
        <noscript>
          <style>{`.preloader{display:none!important}.split__ch{transform:none!important}.hero__fade{opacity:1!important;transform:none!important}`}</style>
        </noscript>
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <Preloader />
        <SmoothScroll />
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <CommandPalette />
        <PageTransition />
        <Cursor />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
