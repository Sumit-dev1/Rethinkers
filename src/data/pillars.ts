export interface GroupPillar {
  id: 'astute' | 'rethinkers';
  numeral: string;
  name: string;
  subtitle: string;
  statusLabel: string;
  description: string;
  highlights: string[];
  footprint: string;
}

export interface PlaybookItem {
  num: string;
  title: string;
  summary: string;
  scopeTag: string;
  bullets: string[];
}

export interface EngagementStage {
  num: string;
  title: string;
  description: string;
  deliverable: string;
}

export interface PhilosophyPillar {
  num: string;
  tag: string;
  title: string;
  description: string;
}

export const GROUP_PILLARS: GroupPillar[] = [
  {
    id: 'astute',
    numeral: 'PILLAR 01',
    name: 'Astute Group',
    subtitle: 'Promoter Group',
    statusLabel: 'Active · Est. 2003',
    description:
      'The Indore promoter group behind Rethinkers Advisory LLP, co-founded in 2003 by Jay (Kumar) Jain and Vijay Jain.',
    highlights: [
      'Promoter of Rethinkers Advisory LLP',
      'Two decades of founder and operating experience in Indore',
      'Co-founded by Jay (Kumar) Jain and Vijay Jain',
    ],
    footprint: 'Indore · Since 2003',
  },
  {
    id: 'rethinkers',
    numeral: 'PILLAR 02',
    name: 'Rethinkers Advisory LLP',
    subtitle: 'Consulting & Capital Advisory',
    statusLabel: 'Active · Indore HQ',
    description:
      'Consulting and capital advisory for startup fundraising, Fund of Funds (FoF) setup and family office setup, plus government startup incubation management (Madhya Pradesh Government’s Crystal IT Park — SRIJAN).',
    highlights: [
      'Startup fundraising: equity and debt, investor readiness and deal structuring',
      'Fund of Funds structuring and LP/GP strategy',
      'Family office setup, allocation, governance and generational handovers',
    ],
    footprint: 'Indore HQ · Central India Startup Hub',
  },
];

export const PLAYBOOK_ITEMS: PlaybookItem[] = [
  {
    num: '01',
    title: 'Startup Fundraising',
    summary:
      'End-to-end capital raising for seed to growth-stage startups: financial modeling, valuation, pitch & data-room readiness, and curated introductions to VCs, angel networks, and institutional investors.',
    scopeTag: 'EQUITY · DEBT · INVESTOR READINESS · DEAL STRUCTURING',
    bullets: [
      'Equity and debt raising from seed to growth stage',
      'Investor readiness: financial model, valuation, pitch and data room',
      'Deal structuring and curated VC, angel and institutional outreach',
    ],
  },
  {
    num: '02',
    title: 'Fund of Funds (FoF) Setup & Advisory',
    summary:
      'Structuring and strategic advisory for Fund of Funds vehicles—connecting institutional and family capital with high-performing early-stage VC funds, micro-VCs, and co-investment platforms.',
    scopeTag: 'FOF STRUCTURING · LP/GP STRATEGY · FUND DEPLOYMENT',
    bullets: [
      'Fund of Funds structuring',
      'LP / GP strategy',
      'Deployment across the VC and angel fund ecosystem',
    ],
  },
  {
    num: '03',
    title: 'Family House Setup & Advisory',
    summary:
      'Setting up structured Family Offices / Family Houses from the ground up: investment policy design, private-market & startup allocation, legacy business modernization, and generational handovers.',
    scopeTag: 'FAMILY OFFICE · ALLOCATION · GOVERNANCE · SUCCESSION',
    bullets: [
      'Family office setup and investment policy design',
      'Direct startup and fund allocation',
      'Legacy business modernization, governance and generational transitions',
    ],
  },
  {
    num: '04',
    title: 'Startup Incubation & Mentoring',
    summary:
      'Under the Rethinkers banner (promoted by Astute Group), the team has managed the Madhya Pradesh Government’s Crystal IT Park incubation centre (SRIJAN) in Indore—delivering mentoring, incubation operations, and startup scaling programs.',
    scopeTag: 'CRYSTAL IT PARK (SRIJAN) · INSTITUTIONAL INCUBATION',
    bullets: [
      'Structured incubation operations and cohort governance',
      'Founder mentoring connected to TiE Indore, NITI Aayog, and AIC-Prestige ecosystems',
      'Bridge from incubation to investor readiness and capital',
    ],
  },
];

export const ENGAGEMENT_STAGES: EngagementStage[] = [
  {
    num: '01',
    title: 'Understand',
    description:
      'Confidential deep-dive into promoter vision, unit economics, family or founder dynamics, and structural bottlenecks.',
    deliverable: 'Diagnostic & Constraint Framing',
  },
  {
    num: '02',
    title: 'Map',
    description:
      'Evaluate pathways through Anekantfication and map the capital, structure, and investor relationships the mandate needs.',
    deliverable: 'Multifold Strategy & Node Map',
  },
  {
    num: '03',
    title: 'Connect',
    description:
      'Assemble vetted VCs, angel networks, fund managers, family offices, and transaction advisors into one aligned room.',
    deliverable: 'Curated Counterparty Room',
  },
  {
    num: '04',
    title: 'Execute',
    description:
      'Fundraising, fund setup, or family office execution, led by Rethinkers Advisory LLP.',
    deliverable: 'Milestone & Capital Delivery',
  },
];

export const THREE_PS: PhilosophyPillar[] = [
  {
    num: '01',
    tag: 'ENTERPRISE & CAPITAL',
    title: 'Professional',
    description:
      'Sound unit economics, disciplined corporate governance, sound capital structure, and institutional readiness across cycles.',
  },
  {
    num: '02',
    tag: 'STEWARDSHIP & LEGACY',
    title: 'Parivaar (Family)',
    description:
      'Respecting multi-generational trust, enabling next-generation business leaders, and executing conflict-free generational handovers.',
  },
  {
    num: '03',
    tag: 'CLARITY & PURPOSE',
    title: 'Personal',
    description:
      'Protecting intellectual honesty, rational calm under pressure, and alignment between long-term ambition and personal ethics.',
  },
];
