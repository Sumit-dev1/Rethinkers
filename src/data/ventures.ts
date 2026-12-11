export type VentureCategory =
  | 'Active'
  | 'FinTech & Capital'
  | 'Advisory & Incubation';

export interface VerifiedVenture {
  id: string;
  name: string;
  timeline: string;
  statusLabel: string;
  isActive: boolean;
  categories: VentureCategory[];
  sector: string;
  summary: string;
  detailedNotes: string[];
  identifier: string;
  sourceName: string;
  sourceUrl?: string;
}

export interface MandateArchetype {
  id: string;
  title: string;
  sector: string;
  pillarFocus: string;
  inflectionPoint: string;
  clustersInvolved: string[];
}

export const VENTURE_FILTER_TABS: ('All' | VentureCategory)[] = [
  'All',
  'Active',
  'FinTech & Capital',
  'Advisory & Incubation',
];

export const VERIFIED_VENTURES: VerifiedVenture[] = [
  {
    id: 'rethinkers-advisory',
    name: 'Rethinkers Advisory LLP',
    timeline: 'Active Brand Banner',
    statusLabel: 'Active',
    isActive: true,
    categories: ['Active', 'Advisory & Incubation'],
    sector: 'Startup Fundraising, Fund of Funds & Family Office Advisory',
    summary:
      'Indore-based consulting and capital advisory firm for startup fundraising, Fund of Funds (FoF) setup and family office setup, and operator of the Madhya Pradesh Government’s Crystal IT Park (SRIJAN) incubation centre.',
    detailedNotes: [
      'Promoted by the Astute Group and led by CEO Jay (Kumar) Jain.',
      'Managed the Madhya Pradesh Government’s Crystal IT Park incubation centre (SRIJAN) in Indore.',
      'Advises family business houses on family office setup, startup and fund allocation, modernization, governance, and generational handovers.',
    ],
    identifier: 'Indore HQ · Consulting & Capital Advisory',
    sourceName: 'eChai Ventures & ChangeForLife',
    sourceUrl: 'https://echai.ventures/grid/indore/rethinkers',
  },
  {
    id: 'ledx',
    name: 'LedX',
    timeline: 'Current engagement',
    statusLabel: 'Active',
    isActive: true,
    categories: ['Active', 'Advisory & Incubation'],
    sector: 'EdTech · Legal Education',
    summary:
      'Online legal education platform imparting practical legal courses and certifications across India.',
    detailedNotes: [
      'Strategic consulting, fundraising advisory, and Advisory Board leadership.',
      'Jay Jain is part of the LedX leadership/advisory team.',
    ],
    identifier: 'Role: Consulting · Fundraising · Advisory Board',
    sourceName: 'LedX — Our Team',
    sourceUrl: 'https://courses.ledx.law/our_team/jay-jain/',
  },
  {
    id: 'social-worth',
    name: 'Social Worth Technologies / Tech India LLP (EarlySalary / Fibe)',
    timeline: '2015 – 2017',
    statusLabel: 'Exited Role',
    isActive: false,
    categories: ['FinTech & Capital'],
    sector: 'FinTech Consumer Lending',
    summary:
      'FinTech consumer lending platform (EarlySalary / Fibe); Jay Jain served in early foundational roles as Director (2015–2016) and Designated Partner (2015–2017).',
    detailedNotes: [
      'Early governance and founding-stage leadership role in one of India’s prominent consumer FinTech lending platforms.',
      'MCA records verify Jay Kumar Jain served as early Director (2015–16) and Designated Partner (2015–17) before exiting the role.',
    ],
    identifier: 'Role: Early Director (2015–16) · Designated Partner (2015–17)',
    sourceName: 'ZaubaCorp MCA Filings',
    sourceUrl: 'https://www.zaubacorp.com/SOCIAL-WORTH-TECH-INDIA-LLP-AAF-2693',
  },
  {
    id: 'rethink-mobility',
    name: 'Rethink Mobility Pvt. Ltd.',
    timeline: 'Oct 2014',
    statusLabel: 'Historical Entity',
    isActive: false,
    categories: ['Advisory & Incubation'],
    sector: 'Early Rethinkers Brand Entity (Mumbai)',
    summary:
      'Mumbai-registered corporate entity (₹10L capital) linked to the early Rethinkers brand and mobility initiatives.',
    detailedNotes: [
      'Incorporated in October 2014 in Mumbai with ₹10L capital.',
      'Linked in corporate directories (Tracxn / ZaubaCorp) to the early Rethinkers brand lineage; current MCA status: Struck Off.',
    ],
    identifier: 'CIN: U74999MH2014PTC258901 · ₹10L Capital',
    sourceName: 'Tracxn & ZaubaCorp',
    sourceUrl:
      'https://www.zaubacorp.com/company/RETHINK-MOBILITY-PRIVATE-LIMITED/U74999MH2014PTC258901',
  },
  {
    id: 'wealthwan-finsec',
    name: 'Wealthwan Finsec Pvt. Ltd.',
    timeline: 'Jan 2020',
    statusLabel: 'Historical Entity',
    isActive: false,
    categories: ['FinTech & Capital'],
    sector: 'Financial Services & FinTech',
    summary:
      'Mumbai-registered financial services and FinTech corporate entity recorded in public MCA directorship filings.',
    detailedNotes: [
      'Incorporated in January 2020 under Mumbai jurisdiction.',
      'Verified via public MCA directorship filings under DIN 00054343; current MCA status: Struck Off.',
    ],
    identifier: 'CIN: U67100MH2020PTC335484',
    sourceName: 'ZaubaCorp MCA Filings',
    sourceUrl: 'https://www.zaubacorp.com/JAY-KUMAR-JAIN-00054343',
  },
];

export const NDA_MANDATE_ARCHETYPES: MandateArchetype[] = [
  {
    id: 'mandate-family-nextgen',
    title: 'Family Office Setup & Generational Handover',
    sector: 'Industrial & Traditional Family House',
    pillarFocus: 'Rethinkers Advisory LLP · Anekantfication & 3Ps',
    inflectionPoint:
      'Multi-generational promoter group setting up a structured family office to allocate into startups and funds while modernizing the legacy business and planning the generational handover.',
    clustersInvolved: ['Family Offices', 'Operators & Advisors', 'Investors & VCs'],
  },
  {
    id: 'mandate-incubation-scale',
    title: 'Incubation & Investor-Readiness Cohort',
    sector: 'Government / Institutional Ecosystem (SRIJAN)',
    pillarFocus: 'Rethinkers Advisory LLP',
    inflectionPoint:
      'Early-stage founders in Central India needing investor readiness, mentoring and structured introductions to VCs, angel networks and institutional investors.',
    clustersInvolved: ['Founders', 'Operators & Advisors', 'Investors & VCs'],
  },
  {
    id: 'mandate-fof-structuring',
    title: 'Fund of Funds Structuring & LP/GP Strategy',
    sector: 'Institutional & Family Capital',
    pillarFocus: 'Rethinkers Advisory LLP',
    inflectionPoint:
      'Institutional and family capital looking to reach high-performing early-stage VC funds, micro-VCs and co-investment platforms through a structured Fund of Funds vehicle.',
    clustersInvolved: ['Family Offices', 'Investors & VCs', 'Operators & Advisors'],
  },
  {
    id: 'mandate-spv-consortium',
    title: 'Corporate Consortium & SPV Capital Structuring',
    sector: 'Cross-Enterprise Infrastructure & Growth',
    pillarFocus: 'Rethinkers Advisory LLP',
    inflectionPoint:
      'Promoter consortium requiring idea valuation, Special Purpose Vehicle (SPV) design, and institutional equity or debt execution across Indore and Mumbai.',
    clustersInvolved: ['Corporates', 'Family Offices', 'Investors & VCs'],
  },
  {
    id: 'mandate-ma-preipo',
    title: 'M&A & Pre-IPO Capital Advisory',
    sector: 'Mid-Market Growth Enterprise',
    pillarFocus: 'Rethinkers Advisory LLP',
    inflectionPoint:
      'Profitable scaling company evaluating strategic acquisitions, growth balance-sheet syndication, or pre-IPO readiness with cross-border UAE/Mumbai capital access.',
    clustersInvolved: ['Corporates', 'Investors & VCs', 'Founders'],
  },
];
