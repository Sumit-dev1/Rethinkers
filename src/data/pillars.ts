export interface GroupPillar {
  id: 'astute' | 'rethinkers' | 'niraga';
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
    subtitle: 'Technology & Product Engineering',
    statusLabel: 'Active · Est. 2003',
    description:
      'Foundational technology and product engineering pillar that pioneered mobile value-added services (VAS), On-Device Portals (ODPs) with 16M+ users, opt-in pre-call video advertising (m-AdCall), and power-sector IoT.',
    highlights: [
      'On-Device Portals (ODPs) across 8+ telcos reaching 16M+ users (Tata DoCoMo, MTS, PT Bakrie)',
      'M-AdCall pre-call/pre-app video ad engine (7.6M+ users, 100M+ HD ads)',
      'Power-sector substation data acquisition & transformer monitoring IoT in Madhya Pradesh',
    ],
    footprint: 'Indore · Telecom & Industrial IoT',
  },
  {
    id: 'rethinkers',
    numeral: 'PILLAR 02',
    name: 'Rethinkers Advisory LLP',
    subtitle: 'Venture Studio & Strategic Advisory',
    statusLabel: 'Active · Indore HQ',
    description:
      'Venture-building studio, government startup incubation management (Madhya Pradesh Government’s Crystal IT Park — SRIJAN), family-business consulting, SPV structuring, and founder coaching.',
    highlights: [
      'Crystal IT Park (SRIJAN) incubation operations, mentoring & startup scaling',
      'Next-gen venture launches, modernization & generational handovers for family houses',
      'Idea valuation, consortium design & Special Purpose Vehicle (SPV) structuring',
    ],
    footprint: 'Indore HQ · Central India Startup Hub',
  },
  {
    id: 'niraga',
    numeral: 'PILLAR 03',
    name: 'Niraga Capital Pvt. Ltd.',
    subtitle: 'Corporate Finance & Transaction Advisory',
    statusLabel: 'Active · Est. Jan 2023',
    description:
      'Corporate finance and transaction advisory arm specializing in M&A, equity and debt fundraising, structured real estate financing, and pre-IPO advisory across Indore, Mumbai, and the UAE.',
    highlights: [
      'Mergers & acquisitions advisory and corporate restructuring execution',
      'Institutional equity, debt syndication & structured real estate financing',
      'Pre-IPO readiness and capital allocation mandates across Indore, Mumbai & UAE',
    ],
    footprint: 'Indore (Vikram Tower) · Mumbai · UAE',
  },
];

export const PLAYBOOK_ITEMS: PlaybookItem[] = [
  {
    num: '01',
    title: 'End-to-End Venture Building (Ideation to Exit)',
    summary:
      'Pairs experienced founding teams with young engineering talent from tier-2 cities to disrupt unorganized markets across IT, mobile apps, FinTech, IoT, power & energy, digital content, advertising, training, and incubation.',
    scopeTag: 'IDEATION → PRODUCT → COMMERCIAL SCALE → EXIT',
    bullets: [
      'Zero-to-one product and engineering buildout rooted in tier-2 talent economics',
      'Go-to-market design, commercial partnerships, and unit-economics discipline',
      'Founder coaching grounded in two decades of operating cycles',
    ],
  },
  {
    num: '02',
    title: 'Government & Startup Incubation Management',
    summary:
      'Under the Rethinkers banner (promoted by Astute Group), the team has managed the Madhya Pradesh Government’s Crystal IT Park incubation centre (SRIJAN) in Indore—delivering mentoring, incubation operations, and startup scaling programs.',
    scopeTag: 'CRYSTAL IT PARK (SRIJAN) · INSTITUTIONAL INCUBATION',
    bullets: [
      'Structured incubation operations and cohort governance',
      'Founder mentoring connected to TiE Indore, NITI Aayog, and AIC-Prestige ecosystems',
      'Bridge from institutional incubation to commercial customer acquisition and capital',
    ],
  },
  {
    num: '03',
    title: 'Family Business & Family Office Advisory',
    summary:
      'Advises major family business houses on helping next-generation leaders launch new ventures, scaling legacy businesses, aligning family-office investments with emerging technologies, and executing smooth generational handovers.',
    scopeTag: 'NEXT-GEN VENTURES · MODERNIZATION · SUCCESSION',
    bullets: [
      'Equipping next-gen promoters to launch technology-enabled adjacent businesses',
      'Digital modernization and governance alignment for legacy operating enterprises',
      'Structuring technology allocations and smooth inter-generational stewardship',
    ],
  },
  {
    num: '04',
    title: 'Strategic Structuring, Consortiums & SPVs',
    summary:
      'Guides long-term vision framing, idea valuation, corporate consortium formation, and structuring Special Purpose Vehicles (SPVs), with M&A and capital execution supported via sister firm Niraga Capital.',
    scopeTag: 'SPVS · CONSORTIUMS · M&A VIA NIRAGA CAPITAL',
    bullets: [
      'Long-term strategic vision framing and intellectual property / idea valuation',
      'Multi-stakeholder corporate consortiums and Special Purpose Vehicle architecture',
      'Seamless M&A, debt/equity fundraising, and pre-IPO execution with Niraga Capital',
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
      'Evaluate pathways through Anekantfication and map required product, talent, SPV, or capital nodes across the group.',
    deliverable: 'Multifold Strategy & Node Map',
  },
  {
    num: '03',
    title: 'Connect',
    description:
      'Assemble vetted operators, engineering teams, institutional investors, and transaction advisors into one aligned room.',
    deliverable: 'Curated Counterparty Room',
  },
  {
    num: '04',
    title: 'Execute',
    description:
      'Ongoing venture governance, incubation support, or transaction execution alongside Astute Group and Niraga Capital.',
    deliverable: 'Milestone & Capital Delivery',
  },
];

export const THREE_PS: PhilosophyPillar[] = [
  {
    num: '01',
    tag: 'ENTERPRISE & CAPITAL',
    title: 'Professional',
    description:
      'Sound unit economics, disciplined corporate governance, durable technology architecture, and institutional readiness across cycles.',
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
