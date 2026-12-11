export type ConvergenceNodeKind = 'pillar' | 'network';

export interface ConvergenceNodeMeta {
  id: string;
  kind: ConvergenceNodeKind;
  code: string;
  label: string;
  shortLabel: string;
  subLabel: string;
  badge: string;
  nodeCount?: number;
  summary: string;
  valueProp: string;
  inflectionPoints: string[];
  connectedIds: string[];
  connectedLabels: string[];
}

export const ECOSYSTEM_TOTALS = {
  coreClusterNodes: '5,200+',
  totalNetworkRelationships: '6,000+',
};

export const PILLAR_CONVERGENCE_NODES: Record<string, ConvergenceNodeMeta> = {
  astute: {
    id: 'astute',
    kind: 'pillar',
    code: 'PL_01',
    label: 'Astute Group',
    shortLabel: 'Astute Group',
    subLabel: 'PROMOTER GROUP',
    badge: 'Pillar 01 · Est. 2003',
    summary:
      'Promoter group of Rethinkers Advisory LLP, founded in Indore in 2003, bringing two decades of founder and operating experience to every mandate.',
    valueProp:
      'Lends founder-operator judgment to diligence, governance and board conversations across startup, fund and family-office mandates.',
    inflectionPoints: [
      'Operator-led diligence on startup fundraising and fund mandates.',
      'Governance and board perspective for founders and family business houses.',
    ],
    connectedIds: ['founders', 'operators', 'corporates', 'ai-tech'],
    connectedLabels: ['Founders', 'Operators & Advisors', 'Corporates', 'AI & Technology'],
  },
  rethinkers: {
    id: 'rethinkers',
    kind: 'pillar',
    code: 'PL_02',
    label: 'Rethinkers Advisory LLP',
    shortLabel: 'Rethinkers LLP',
    subLabel: 'CAPITAL ADVISORY',
    badge: 'Pillar 02 · Indore HQ',
    summary:
      'Consulting and capital advisory firm for startup fundraising, Fund of Funds (FoF) setup and family office setup, and MP Government Crystal IT Park (SRIJAN) incubation operator.',
    valueProp:
      'Serves as the convergence hub aligning founders, fund managers, family business houses and capital partners.',
    inflectionPoints: [
      'End-to-end startup fundraising, from investor readiness to curated VC, angel and institutional introductions.',
      'Fund of Funds structuring, LP/GP strategy, and family office setup and governance.',
    ],
    connectedIds: ['founders', 'investors', 'family-offices', 'operators', 'corporates', 'ai-tech'],
    connectedLabels: [
      'Founders',
      'Investors & VCs',
      'Family Offices',
      'Operators & Advisors',
      'Corporates',
      'AI & Technology',
    ],
  },
};

export const ECOSYSTEM_CLUSTERS: ConvergenceNodeMeta[] = [
  {
    id: 'founders',
    kind: 'network',
    code: 'CL_01',
    label: 'Founders',
    shortLabel: 'Founders',
    subLabel: 'FUNDRAISING',
    badge: 'Cluster 01 · 1,180 Nodes',
    nodeCount: 1180,
    summary:
      'Seed to growth-stage founders preparing to raise equity or debt, backed by Crystal IT Park incubation heritage and investor-readiness support.',
    valueProp:
      'We work alongside founders on financial modeling, valuation, pitch and data-room readiness, and curated investor introductions.',
    inflectionPoints: [
      'Investor readiness: financial model, valuation, pitch and data room.',
      'Moving from early product traction to institutional revenue and capital readiness.',
      'Structuring consortium partnerships, SPVs, and M&A exit pathways.',
    ],
    connectedIds: ['astute', 'rethinkers'],
    connectedLabels: ['Astute Group', 'Rethinkers Advisory LLP'],
  },
  {
    id: 'investors',
    kind: 'network',
    code: 'CL_02',
    label: 'Investors & VCs',
    shortLabel: 'Investors & VCs',
    subLabel: 'CAPITAL & DEAL FLOW',
    badge: 'Cluster 02 · 940 Nodes',
    nodeCount: 940,
    summary:
      'Angel networks, institutional venture funds, and growth allocators connected through TiE Indore (100+ Charter Members) and Rethinkers fundraising mandates.',
    valueProp:
      'Connects thesis-driven capital with operator-vetted ventures, co-investment SPVs, and growth-stage corporate finance transactions.',
    inflectionPoints: [
      'Sourcing curated regional and cross-border deal flow across Central India, Mumbai & UAE.',
      'Operator-led commercial and technical diligence prior to capital commitment.',
      'Co-structuring follow-on syndication, debt/equity rounds, and pre-IPO pathways.',
    ],
    connectedIds: ['rethinkers'],
    connectedLabels: ['Rethinkers Advisory LLP'],
  },
  {
    id: 'family-offices',
    kind: 'network',
    code: 'CL_03',
    label: 'Family Offices',
    shortLabel: 'Family Offices',
    subLabel: 'FAMILY OFFICE SETUP',
    badge: 'Cluster 03 · 520 Nodes',
    nodeCount: 520,
    summary:
      'Multi-generational business families setting up family offices, allocating to startups and funds, modernizing legacy businesses and planning succession.',
    valueProp:
      'Helps family business houses build structured family offices from the ground up while safeguarding legacy stewardship and executing smooth handovers.',
    inflectionPoints: [
      'Setting up structured family offices with a clear investment policy.',
      'Allocating directly into startups and early-stage VC funds.',
      'Navigating generational transitions and corporate governance with Anekantfication.',
    ],
    connectedIds: ['rethinkers'],
    connectedLabels: ['Rethinkers Advisory LLP'],
  },
  {
    id: 'operators',
    kind: 'network',
    code: 'CL_04',
    label: 'Operators & Advisors',
    shortLabel: 'Operators',
    subLabel: 'EXECUTION BENCH',
    badge: 'Cluster 04 · 860 Nodes',
    nodeCount: 860,
    summary:
      'Practicing founders, NITI Aayog & AIC-Prestige mentors, governance board leaders, and domain specialists bringing lived execution judgment.',
    valueProp:
      'Deploys real operating practitioners—not theoretical slide consultants—into incubation cohorts, board seats, and enterprise transformation engagements.',
    inflectionPoints: [
      'Providing hands-on founder coaching and incubation mentorship (Crystal IT Park / AIC-Prestige).',
      'Bringing independent governance and cross-sector lateral judgment to complex decisions.',
      'Building domain leadership benches across finance, governance and sector expertise.',
    ],
    connectedIds: ['astute', 'rethinkers'],
    connectedLabels: ['Astute Group', 'Rethinkers Advisory LLP'],
  },
  {
    id: 'corporates',
    kind: 'network',
    code: 'CL_05',
    label: 'Corporates',
    shortLabel: 'Corporates',
    subLabel: 'M&A & CONSORTIUMS',
    badge: 'Cluster 05 · 640 Nodes',
    nodeCount: 640,
    summary:
      'Enterprise promoters and corporate groups executing digital modernization, strategic consortiums, SPVs, and M&A or financing transactions.',
    valueProp:
      'Bridges established enterprises with startups, consortium formation, and Rethinkers capital advisory.',
    inflectionPoints: [
      'Structuring multi-party corporate consortiums and Special Purpose Vehicles (SPVs).',
      'Advising on M&A and institutional debt/equity raises.',
      'Modernizing legacy workflows across traditional industries and tier-2 growth hubs.',
    ],
    connectedIds: ['astute', 'rethinkers'],
    connectedLabels: ['Astute Group', 'Rethinkers Advisory LLP'],
  },
  {
    id: 'ai-tech',
    kind: 'network',
    code: 'CL_06',
    label: 'AI & Technology',
    shortLabel: 'AI & Tech',
    subLabel: 'SECTOR SPECIALISTS',
    badge: 'Cluster 06 · 1,060 Nodes',
    nodeCount: 1060,
    summary:
      'Technical and sector specialists who support commercial and technical diligence on startup and fund mandates.',
    valueProp:
      'Grounds investment decisions in practical technical review before capital is committed.',
    inflectionPoints: [
      'Integrating pragmatic AI workflows into operations (inspired by “Magic of AI in 6 letters & a GSheet!”).',
      'Technical architecture review and product-market validation for founders and allocators.',
    ],
    connectedIds: ['astute', 'rethinkers'],
    connectedLabels: ['Astute Group', 'Rethinkers Advisory LLP'],
  },
];

export const ALL_CONVERGENCE_NODES: Record<string, ConvergenceNodeMeta> = {
  ...PILLAR_CONVERGENCE_NODES,
  ...ECOSYSTEM_CLUSTERS.reduce<Record<string, ConvergenceNodeMeta>>((acc, cluster) => {
    acc[cluster.id] = cluster;
    return acc;
  }, {}),
};
