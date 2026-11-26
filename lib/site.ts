// Single source of truth for portfolio content.
// Everything here is taken from Kerith's résumé (v3.2). Do not add metrics or claims
// that are not backed by real work.

export const site = {
  name: 'Kerith Paul Perla',
  shortName: 'Kerith Paul',
  initials: 'KP',
  role: 'AI Engineer',
  tagline: 'Generative AI & Applied AI — LLM applications, RAG & agents',
  description:
    'Kerith Paul Perla is an AI Engineer in Hyderabad building production Generative AI: LangChain/LangGraph multi-agent workflows, RAG pipelines with structured outputs, and OCR-based document intelligence in Python and FastAPI.',
  email: 'kerithpaul188@gmail.com',
  github: 'https://github.com/KerithPaul',
  linkedin: 'https://www.linkedin.com/in/kerith-paul-perla-9b304b319',
  resumePath: '/resume.pdf',
  portrait: '/images/kerith.png',
  location: 'Hyderabad, Telangana, India',
  city: 'Hyderabad',
  timezone: 'Asia/Kolkata',
  status: 'Open to AI Engineer roles',
};

export const nav = [
  { href: '/about', label: 'About' },
  { href: '/projects', label: 'Work' },
  { href: '/experience', label: 'Experience' },
  { href: '/skills', label: 'Stack' },
  { href: '/contact', label: 'Contact' },
];

export type Stage = { label: string; items: string[] };

export type Project = {
  slug: string;
  title: string;
  kind: string;
  origin: 'Open source' | 'LexFintech';
  summary: string;
  intro: string;
  tags: string[];
  stack: string[];
  repo?: string;
  highlights: { title: string; body: string }[];
  facts: { value: string; label: string }[];
  pipeline: Stage[];
};

export const projects: Project[] = [
  {
    slug: 'optimizeros',
    title: 'OptimizerOS',
    kind: 'Agentic SEO / AEO / GEO optimization platform',
    origin: 'Open source',
    summary:
      'Seven specialised agents, a hybrid GraphRAG evidence layer and a sandboxed safety loop for optimizing websites for search and answer engines.',
    intro:
      'OptimizerOS turns a website into a single analysable model, retrieves evidence with a three-stage hybrid RAG pipeline, and lets a team of agents propose changes that are validated in a sandbox and can always be rolled back.',
    tags: ['Multi-agent', 'GraphRAG', 'Safety'],
    stack: ['Python', 'FastAPI', 'Next.js', 'LangChain', 'Qdrant', 'Neo4j', 'Docker', 'Playwright'],
    repo: 'https://github.com/KerithPaul/OptimizerOS',
    highlights: [
      {
        title: 'One Website Model',
        body: 'Built an engine that ingests three source types — GitHub repositories, WordPress sites and live URLs — into one Website Model for consistent code, page and content analysis.',
      },
      {
        title: 'Three-stage hybrid RAG',
        body: 'Engineered a GraphRAG-style pipeline combining Qdrant vector search, Neo4j knowledge-graph traversal and BAAI cross-encoder reranking to return citation-backed LLM evidence.',
      },
      {
        title: 'Seven-agent system',
        body: 'Designed Research, SEO, AEO, GEO, Code, Platform and Reviewer agents, with an Evidence Engine that traces findings from observations to rules, confidence scores and hypotheses.',
      },
      {
        title: 'Safety workflow',
        body: 'Added Docker-sandboxed validation, Playwright/Lighthouse browser verification and rollback across Git commits, WordPress revisions and AST-tracked code changes.',
      },
    ],
    facts: [
      { value: '3', label: 'Source types ingested' },
      { value: '3', label: 'Retrieval stages' },
      { value: '7', label: 'Specialised agents' },
      { value: '3', label: 'Rollback targets' },
    ],
    pipeline: [
      { label: 'Ingest', items: ['GitHub repos', 'WordPress', 'Live URLs'] },
      { label: 'Website Model', items: ['Code', 'Pages', 'Content'] },
      { label: 'Hybrid RAG', items: ['Qdrant vectors', 'Neo4j graph', 'BAAI reranker'] },
      { label: 'Agents ×7', items: ['Research · SEO · AEO', 'GEO · Code', 'Platform · Reviewer'] },
      { label: 'Evidence Engine', items: ['Observation → Rule', 'Confidence', 'Hypothesis'] },
      { label: 'Safety', items: ['Docker sandbox', 'Playwright / Lighthouse', 'Rollback'] },
    ],
  },
  {
    slug: 'knowledge-intelligence',
    title: 'Knowledge Intelligence',
    kind: 'Production-oriented RAG system',
    origin: 'Open source',
    summary:
      'A RAG architecture for technical documentation: structure-aware Markdown ingestion, local embeddings, dense + sparse Qdrant indexing and swappable LLM providers.',
    intro:
      'Knowledge Intelligence is built for technical docs, where headings, frontmatter and code blocks carry meaning. The pipeline keeps that structure intact from ingestion to retrieval, and every provider sits behind an interface.',
    tags: ['RAG', 'Hybrid search', 'Clean interfaces'],
    stack: ['Python', 'FastAPI', 'Qdrant', 'Sentence Transformers', 'BM25', 'Docker'],
    repo: 'https://github.com/KerithPaul/Knowledge-Intelligence',
    highlights: [
      {
        title: 'Markdown-aware ingestion',
        body: 'Designed ingestion that preserves heading hierarchy, frontmatter and code blocks, using structure-aware chunking with token overlap.',
      },
      {
        title: 'Local embedding layer',
        body: 'Built embeddings on local bge-small-en-v1.5 via Sentence Transformers — no paid embedding API in the loop.',
      },
      {
        title: 'Dense + sparse indexing',
        body: 'Indexed into Qdrant with dense and sparse vectors, chunk metadata and idempotent re-indexing.',
      },
      {
        title: 'Provider-independent design',
        body: 'Defined LLMClient and EmbeddingClient interfaces with a Groq implementation, so providers can be replaced without touching the rest of the pipeline.',
      },
    ],
    facts: [
      { value: '2', label: 'Vector types (dense + sparse)' },
      { value: '2', label: 'Provider interfaces' },
      { value: '0', label: 'Paid embedding APIs' },
    ],
    pipeline: [
      { label: 'Docs', items: ['Markdown', 'Frontmatter', 'Code blocks'] },
      { label: 'Chunking', items: ['Heading-aware', 'Token overlap'] },
      { label: 'Embed', items: ['bge-small-en-v1.5', 'Sentence Transformers'] },
      { label: 'Index', items: ['Qdrant dense', 'Sparse / BM25', 'Metadata'] },
      { label: 'Generate', items: ['LLMClient', 'Groq'] },
    ],
  },
];

export const experience = {
  company: 'LexFintech',
  role: 'AI Engineer',
  period: 'Jul 2025 — Oct 2026',
  points: [
    { tag: 'GenAI', text: 'Built LLM-powered document generation services in FastAPI using Hugging Face models and the Groq API, producing citation-backed outputs with grounded recommendations.' },
    { tag: 'RAG', text: 'Implemented a RAG pipeline with Pydantic-validated structured outputs and ran local LLM inference via Ollama to cut paid-API inference cost.' },
    { tag: 'Agents', text: 'Designed multi-agent workflows with LangChain and LangGraph, using cooperating agents for intent classification and structured profiling of unstructured inquiries from multiple channels.' },
    { tag: 'Document AI', text: 'Developed document processing that extracts text from native PDF and DOCX files, applies OCR (Mistral) to scanned documents and images, and translates English into Indian languages.' },
    { tag: 'Architecture', text: 'Architected a microservices platform on NestJS, Next.js, Prisma and MySQL with independently deployable modules, containerised with Docker on a Linux VPS.' },
    { tag: 'Security', text: 'Secured services with stateless RS256 JWT authentication verified via a shared public key, and role-based access control across multiple user roles.' },
  ],
};

export const education = {
  school: 'DVR & Dr. HS MIC College of Technology',
  degree: 'Bachelor of Technology (B.Tech)',
  period: '2021 — 2025',
  grade: 'CGPA 7.6 / 10',
};

export const certifications = [
  { name: 'Oracle Cloud Infrastructure 2024 Generative AI Certified Professional', issuer: 'Oracle' },
  { name: 'Certified Ethical Hacker (CEH v12)', issuer: 'EC-Council' },
];

export const skillGroups = [
  { title: 'Generative AI & Agents', items: ['LLMs', 'Generative AI', 'Prompt Engineering', 'LangChain', 'LangGraph', 'Multi-Agent Systems', 'Agentic Workflows', 'Tool Calling', 'Function Calling', 'Structured Outputs', 'Pydantic', 'Hugging Face', 'Ollama', 'Groq API'] },
  { title: 'RAG & Retrieval', items: ['Retrieval-Augmented Generation', 'Qdrant', 'Hybrid Search', 'BM25', 'Embeddings', 'Semantic Search', 'Reranking', 'GraphRAG', 'Neo4j', 'Sentence Transformers'] },
  { title: 'NLP & Document AI', items: ['NLP', 'OCR (Mistral)', 'PDF / DOCX Parsing', 'Scikit-learn', 'PyTorch'] },
  { title: 'Backend & APIs', items: ['FastAPI', 'REST APIs', 'NestJS', 'Next.js', 'Microservices', 'Server-Sent Events', 'Prisma'] },
  { title: 'Databases & Security', items: ['PostgreSQL', 'MySQL', 'Redis', 'Schema Design', 'JWT Authentication', 'RBAC'] },
  { title: 'Cloud & DevOps', items: ['Docker', 'Linux', 'VPS Deployment', 'Git', 'GitHub'] },
  { title: 'Languages', items: ['Python', 'SQL', 'TypeScript', 'JavaScript'] },
];

export const capabilities = [
  {
    key: 'Agents',
    title: 'Agentic workflows',
    body: 'Multi-agent systems on LangChain and LangGraph — tool calling, structured outputs and orchestration that turns messy input into dependable decisions.',
    items: ['LangGraph', 'Tool calling', 'Function calling', 'Pydantic'],
  },
  {
    key: 'Retrieval',
    title: 'RAG that cites its sources',
    body: 'Hybrid retrieval with dense + sparse vectors, knowledge graphs and cross-encoder reranking, returning grounded, citation-backed evidence.',
    items: ['Qdrant', 'BM25', 'Neo4j', 'Reranking'],
  },
  {
    key: 'Documents',
    title: 'Document intelligence',
    body: 'Native PDF/DOCX parsing, Mistral OCR for scans and images, and translation into Indian languages for real-world document flows.',
    items: ['OCR', 'PDF / DOCX', 'NLP', 'Translation'],
  },
  {
    key: 'Delivery',
    title: 'Production backends',
    body: 'FastAPI and NestJS services, microservices with RS256 JWT and RBAC, containerised with Docker and deployed on Linux.',
    items: ['FastAPI', 'NestJS', 'Docker', 'Linux VPS'],
  },
];

export const marqueeWords = ['Python', 'Agentic AI', 'LangGraph', 'VectorDB', 'FastAPI', 'Neo4j', 'Pydantic', 'RAG Systems', 'LLM Engineering', 'NestJS', 'Docker', 'Knowledge Graphs'];
