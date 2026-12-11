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
    subLabel: 'TECH & IOT',
    badge: 'Pillar 01 · Est. 2003',
    summary:
      'Technology and product engineering pillar behind On-Device Portals (16M+ users across 8+ telcos), pre-call video ads (m-AdCall, 7.6M+ users), and Madhya Pradesh power-sector IoT.',
    valueProp:
      'Brings two decades of production telecom, mobile platform, and industrial IoT engineering into emerging ventures and corporate modernization mandates.',
    inflectionPoints: [
      'Architecting scalable mobile, web, and IoT systems with tier-2 engineering discipline.',
      'Supporting technical validation and digital product buildouts for studio ventures.',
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
    subLabel: 'STUDIO & ADVISORY',
    badge: 'Pillar 02 · Indore HQ',
    summary:
      'Startup venture studio, MP Government Crystal IT Park (SRIJAN) incubation operator, family-business consulting firm, SPV architect, and founder coaching partner.',
    valueProp:
      'Serves as the strategic convergence hub aligning founders, promoter families, incubation institutions, and capital partners.',
    inflectionPoints: [
      'End-to-end venture building from ideation to commercial scale and exit.',
      'Family business transitions, next-gen venture launches, and SPV structuring.',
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
  niraga: {
    id: 'niraga',
    kind: 'pillar',
    code: 'PL_03',
    label: 'Niraga Capital Pvt. Ltd.',
    shortLabel: 'Niraga Capital',
    subLabel: 'M&A & CAPITAL',
    badge: 'Pillar 03 · Indore · Mumbai · UAE',
    summary:
      'Corporate finance and transaction advisory arm executing M&A, institutional equity and debt fundraising, real estate financing, and pre-IPO advisory across Indore, Mumbai, and UAE.',
    valueProp:
      'Converts strategic alignment into executable capital transactions—bridging Central India enterprises with Mumbai and UAE financial institutions.',
    inflectionPoints: [
      'M&A advisory, growth equity/debt syndication, and structured real estate financing.',
      'Pre-IPO preparation and capital structure optimization for scaling businesses.',
    ],
    connectedIds: ['investors', 'family-offices', 'corporates', 'founders'],
    connectedLabels: ['Investors & VCs', 'Family Offices', 'Corporates', 'Founders'],
  },
};

export const ECOSYSTEM_CLUSTERS: ConvergenceNodeMeta[] = [
  {
    id: 'founders',
    kind: 'network',
    code: 'CL_01',
    label: 'Founders',
    shortLabel: 'Founders',
    subLabel: 'VENTURE BUILD',
    badge: 'Cluster 01 · 1,180 Nodes',
    nodeCount: 1180,
    summary:
      'High-conviction builders paired with experienced co-founding judgment, tier-2 engineering talent, Crystal IT Park incubation heritage, and capital readiness.',
    valueProp:
      'We work alongside founders from ideation through commercial scale and exit—diagnosing product, talent, or capital bottlenecks before they stall momentum.',
    inflectionPoints: [
      'Pairing seasoned entrepreneurial leadership with young tier-2 engineering teams.',
      'Moving from early product traction to institutional revenue and capital readiness.',
      'Structuring consortium partnerships, SPVs, and M&A exit pathways.',
    ],
    connectedIds: ['astute', 'rethinkers', 'niraga'],
    connectedLabels: ['Astute Group', 'Rethinkers Advisory LLP', 'Niraga Capital Pvt. Ltd.'],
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
      'Angel networks, institutional venture funds, and growth allocators connected through TiE Indore (100+ Charter Members) and Niraga Capital mandates.',
    valueProp:
      'Connects thesis-driven capital with operator-vetted ventures, co-investment SPVs, and growth-stage corporate finance transactions.',
    inflectionPoints: [
      'Sourcing curated regional and cross-border deal flow across Central India, Mumbai & UAE.',
      'Operator-led commercial and technical diligence prior to capital commitment.',
      'Co-structuring follow-on syndication, debt/equity rounds, and pre-IPO pathways.',
    ],
    connectedIds: ['rethinkers', 'niraga'],
    connectedLabels: ['Rethinkers Advisory LLP', 'Niraga Capital Pvt. Ltd.'],
  },
  {
    id: 'family-offices',
    kind: 'network',
    code: 'CL_03',
    label: 'Family Offices',
    shortLabel: 'Family Offices',
    subLabel: 'NEXT-GEN & LEGACY',
    badge: 'Cluster 03 · 520 Nodes',
    nodeCount: 520,
    summary:
      'Multi-generational business families and promoter offices navigating next-gen venture creation, technology alignment, modernization, and succession.',
    valueProp:
      'Helps established family business houses launch new-age ventures for next-gen leaders while safeguarding core legacy stewardship and executing smooth handovers.',
    inflectionPoints: [
      'Designing next-generation venture studios or technology arms alongside legacy holdings.',
      'Aligning family-office direct investments with vetted emerging technology themes.',
      'Navigating generational transitions and corporate governance with Anekantfication.',
    ],
    connectedIds: ['rethinkers', 'niraga'],
    connectedLabels: ['Rethinkers Advisory LLP', 'Niraga Capital Pvt. Ltd.'],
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
      'Building domain leadership benches across product, telecom, FinTech, and industrial IoT.',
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
      'Bridges established enterprise distribution and balance sheets with agile product engineering, consortium formation, and Niraga Capital advisory.',
    inflectionPoints: [
      'Structuring multi-party corporate consortiums and Special Purpose Vehicles (SPVs).',
      'Executing M&A, real estate financing, and institutional debt/equity raises via Niraga Capital.',
      'Modernizing legacy workflows across traditional industries and tier-2 growth hubs.',
    ],
    connectedIds: ['astute', 'rethinkers', 'niraga'],
    connectedLabels: ['Astute Group', 'Rethinkers Advisory LLP', 'Niraga Capital Pvt. Ltd.'],
  },
  {
    id: 'ai-tech',
    kind: 'network',
    code: 'CL_06',
    label: 'AI & Technology',
    shortLabel: 'AI & Tech',
    subLabel: 'IOT, MOBILE & AI',
    badge: 'Cluster 06 · 1,060 Nodes',
    nodeCount: 1060,
    summary:
      'Technical builders and domain architects across applied AI, mobile platforms, telecom VAS, and industrial/power-sector IoT.',
    valueProp:
      'Grounds technology decisions in real production track records—from 16M+ ODP deployments and power-grid IoT to practical applied AI workflows.',
    inflectionPoints: [
      'Integrating pragmatic AI workflows into operations (inspired by “Magic of AI in 6 letters & a GSheet!”).',
      'Engineering industrial IoT, mobile, and SaaS solutions tailored for unorganized markets.',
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
