export type NavLink = { label: string; href: `#${string}` };

export type SystemEntry = {
  name: string;
  status?: string;
  summary: string;
  highlights: string[];
};

export type Principle = { title: string; body: string };

export type ServiceTrack = { title: string; lead: string; items: string[] };

export type Faq = { question: string; answer: string };

export const contactEmail = 'digitlnomadnexus@gmail.com';

export const formEndpoint = 'https://formspree.io/f/myzjjelg';

export const navLinks: NavLink[] = [
  { label: 'Systems', href: '#products' },
  { label: 'Method', href: '#method' },
  { label: 'Services', href: '#services' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
];

export const hero = {
  eyebrow: 'Digital Nomad LLC',
  title: 'Living systems, engineered.',
  lead: 'We build and operate autonomous software — multi-venue trading infrastructure, real-time audio DSP, and agent workflows — under our own Living Systems method: typed boundaries, deterministic verification, and cross-model audits.',
};

export const systems: SystemEntry[] = [
  {
    name: 'Phronarch',
    status: 'Multi-venue paper burn-in',
    summary: 'Quantitative trading and execution platform for equities and crypto.',
    highlights: [
      'Equity and crypto sleeves run ring-fenced, with no shared capital pool',
      'Per-venue execution modes and replayable market telemetry',
      'Live capital stays disarmed until burn-in gates clear',
    ],
  },
  {
    name: 'Living Systems (LSM & LSA)',
    status: 'LSM v1.4 · LSA v5.4.0 · Binding Profile v3.0',
    summary:
      'Specification and engineering framework for autopoietic, self-verifying software — an open methodology with proprietary runtime tooling.',
    highlights: [
      'Portable bindings carry one rulebook into every repository',
      'Builder and read-only auditor roles assigned by process step, not by vendor',
      'Navigable context graph of small, auditable knowledge nodes',
    ],
  },
  {
    name: 'HumSynth',
    status: 'Audio-to-MIDI R&D · core DSP complete',
    summary: 'Real-time voice-to-MIDI engine in Rust for live performance and generative audio.',
    highlights: [
      'Zero-allocation audio path: ring-buffered capture behind a noise gate',
      'Streaming YIN pitch detection with parabolic refinement',
      '14-bit pitch-bend and expression output, plus melodic-contour prompts',
      'Next: live audio I/O, a virtual MIDI port, and a CLAP/VST3 plugin',
    ],
  },
  {
    name: 'ShelterSource',
    summary: 'Crowdsourced community resource discovery platform.',
    highlights: [],
  },
];

export const method = {
  title: 'The Living Systems method',
  lead: 'Every system here is built and operated under the Living Systems Methodology (LSM v1.4) and Architecture (LSA v5.4.0).',
  principles: [
    {
      title: 'Ground truth over performance',
      body: 'Systems never fabricate state or claim an unverified check passed. When a feed degrades, it surfaces as explicit telemetry — never as synthetic data.',
    },
    {
      title: 'Typed boundaries',
      body: 'Every API, table, and interface port carries an explicit schema and runtime bounds checks.',
    },
    {
      title: 'Deterministic first',
      body: 'Compilers, type checks, and schema checks run before any model is consulted, and production paths never depend on a cloud model being available.',
    },
    {
      title: 'Cross-family audit',
      body: 'High-consequence changes are reviewed read-only by a model from a different family than the one that built them.',
    },
    {
      title: 'Human gates on real stakes',
      body: 'Live capital, secrets, and public exposure stay behind explicit human sign-off.',
    },
    {
      title: 'Navigable context',
      body: 'Operational knowledge lives in a graph of small nodes that agents load one hop at a time.',
    },
  ] satisfies Principle[],
};

export const services = {
  lead: 'Custom software development, technical consulting, and specialized engineering.',
  tracks: [
    {
      title: 'Custom Applications',
      lead: 'Modern, performant, and secure web and mobile applications that optimize workflows and engage users.',
      items: [
        'Web & Mobile App Development',
        'Automated Business Platforms & E-Commerce',
        'Custom Enterprise Tools & Workflow Automation',
        'Seamless Third-Party & API Integrations',
      ],
    },
    {
      title: 'Consulting',
      lead: 'Define your technical roadmap, choose the right stack, and optimize your engineering processes.',
      items: [
        'Software Architecture & Tech Stack Advisory',
        'Cloud Strategy & Performance Optimization',
        'Business Process & Workflow Consulting',
        'Legacy System Modernization Roadmap',
      ],
    },
    {
      title: 'Specialized Engineering',
      lead: 'The capabilities behind our own systems, available for client work.',
      items: [
        'Real-Time Audio DSP & MIDI Tooling in Rust',
        'Market-Data & Execution Infrastructure',
        'MCP Servers & Agent Orchestration',
        'Verification & Cross-Model Audit Pipelines',
      ],
    },
  ] satisfies ServiceTrack[],
};

export const about = {
  paragraphs: [
    'Digital Nomad LLC is a founder-led software engineering company. It designs, builds, and operates its own systems — trading infrastructure, real-time audio DSP, and the agent workflows that maintain them — and brings the same verification discipline to client work.',
    'Autonomous agents handle routine build and audit work under human-gated governance: every change ships with its commit, its verification evidence, and its rollback path.',
  ],
};

export const faqs: Faq[] = [
  {
    question: 'What kinds of engagements do you take on?',
    answer:
      'Custom web and mobile applications, architecture and technical consulting, and specialized engineering: real-time audio DSP, market-data and execution infrastructure, and agent orchestration.',
  },
  {
    question: 'How is work delivered?',
    answer:
      'Remote-first and asynchronous, with calls scheduled when they add value. Milestones ship with build and verification evidence and a documented rollback path.',
  },
];
