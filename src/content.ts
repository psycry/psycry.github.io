// Single source of truth for digitalnomad.sh copy. Every claim here is sourced from the systems
// themselves (repos, state-bus specs); there is no filler or sample data.

export type HttpsUrl = `https://${string}`;
export type SitePath = `/${string}`;

export interface SectionCopy {
  readonly id: string;
  readonly nav: string;
  readonly eyebrow: string;
  readonly title: string;
  readonly lead: string;
}

export interface SystemEntry {
  readonly id: string;
  readonly name: string;
  readonly status?: string;
  readonly summary: string;
  readonly highlights: readonly string[];
}

export interface Principle {
  readonly title: string;
  readonly body: string;
}

export interface ServiceTrack {
  readonly title: string;
  readonly lead: string;
  readonly items: readonly string[];
}

export interface Faq {
  readonly question: string;
  readonly answer: string;
}

export interface Site {
  readonly name: string;
  readonly legalName: string;
  readonly origin: HttpsUrl;
  readonly title: string;
  readonly description: string;
  readonly themeColor: string;
  readonly logo: { readonly src: SitePath; readonly width: number; readonly height: number };
  readonly socialImage: { readonly src: SitePath; readonly width: number; readonly height: number; readonly alt: string };
  readonly hero: { readonly eyebrow: string; readonly title: string; readonly lead: string };
  readonly systems: SectionCopy & { readonly entries: readonly SystemEntry[] };
  readonly method: SectionCopy & { readonly principles: readonly Principle[] };
  readonly services: SectionCopy & { readonly tracks: readonly ServiceTrack[] };
  readonly about: SectionCopy & { readonly paragraphs: readonly string[] };
  readonly contact: SectionCopy & {
    readonly email: string;
    readonly timezone: string;
    readonly formEndpoint: HttpsUrl;
    readonly faqs: readonly Faq[];
  };
}

export const content: Site = {
  name: 'Digital Nomad',
  legalName: 'Digital Nomad LLC',
  origin: 'https://digitalnomad.sh',
  title: 'Digital Nomad LLC — Software Engineering & Living Systems Methodology',
  description:
    'Digital Nomad LLC builds and operates autonomous software — trading infrastructure, real-time audio DSP, and agent workflows — under the Living Systems Methodology.',
  themeColor: '#07090c',
  logo: { src: '/dn-logo.png', width: 256, height: 256 },
  socialImage: {
    src: '/og.png',
    width: 1200,
    height: 630,
    alt: 'Digital Nomad LLC — Living systems, engineered.',
  },
  hero: {
    eyebrow: 'Digital Nomad LLC',
    title: 'Living systems, engineered.',
    lead: 'We build and operate autonomous software — multi-venue trading infrastructure, real-time audio DSP, and agent workflows — under our own Living Systems Methodology: typed boundaries, deterministic verification, and cross-model audits.',
  },
  systems: {
    id: 'systems',
    nav: 'Systems',
    eyebrow: 'In operation',
    title: 'Active systems',
    lead: 'Software we build and run ourselves: live-market trading infrastructure, the Living Systems Methodology and Living Systems Architecture specifications, and real-time audio.',
    entries: [
      {
        id: 'phronarch',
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
        id: 'living-systems',
        name: 'Living Systems Methodology (LSM) & Living Systems Architecture (LSA)',
        status: 'LSM v1.4 · LSA v5.4.0 · Profile v3.0',
        summary:
          'Specification and engineering framework for autopoietic, self-verifying software — an open methodology with proprietary runtime tooling.',
        highlights: [
          'Portable bindings carry one rulebook into every repository',
          'Builder and read-only auditor roles assigned by process step, not by vendor',
          'Navigable context graph of small, auditable knowledge nodes',
        ],
      },
      {
        id: 'humsynth',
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
        id: 'sheltersource',
        name: 'ShelterSource',
        summary: 'Crowdsourced community resource discovery platform.',
        highlights: [],
      },
    ],
  },
  method: {
    id: 'method',
    nav: 'Method',
    eyebrow: 'How we build',
    title: 'The Living Systems Methodology',
    lead: 'Every system here is built and operated under the Living Systems Methodology (LSM v1.4) and the Living Systems Architecture (LSA v5.4.0).',
    principles: [
      {
        title: 'Ground truth over performance',
        body: 'Systems never fabricate state or claim an unverified check passed. When a feed degrades, it surfaces as explicit telemetry — never as synthetic data.',
      },
      { title: 'Typed boundaries', body: 'Every API, table, and interface port carries an explicit schema and runtime bounds checks.' },
      {
        title: 'Deterministic first',
        body: 'Compilers, type checks, and schema checks run before any model is consulted, and production paths never depend on a cloud model being available.',
      },
      {
        title: 'Cross-family audit',
        body: 'High-consequence changes are reviewed read-only by a model from a different family than the one that built them.',
      },
      { title: 'Human gates on real stakes', body: 'Live capital, secrets, and public exposure stay behind explicit human sign-off.' },
      { title: 'Navigable context', body: 'Operational knowledge lives in a graph of small nodes that agents load one hop at a time.' },
    ],
  },
  services: {
    id: 'services',
    nav: 'Services',
    eyebrow: 'Work with us',
    title: 'Services',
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
    ],
  },
  about: {
    id: 'about',
    nav: 'About',
    eyebrow: 'The company',
    title: 'About',
    lead: 'A founder-led software engineering company.',
    paragraphs: [
      'Digital Nomad LLC designs, builds, and operates its own systems — trading infrastructure, real-time audio DSP, and the agent workflows that maintain them — and brings the same verification discipline to client work.',
      'Autonomous agents handle routine build and audit work under human-gated governance: every change ships with its commit, its verification evidence, and its rollback path.',
    ],
  },
  contact: {
    id: 'contact',
    nav: 'Contact',
    eyebrow: 'Start a project',
    title: 'Contact',
    lead: 'Have a project in mind? Send a note.',
    email: 'digitlnomadnexus@gmail.com',
    timezone: 'US Eastern (ET)',
    formEndpoint: 'https://formspree.io/f/myzjjelg',
    faqs: [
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
    ],
  },
};
