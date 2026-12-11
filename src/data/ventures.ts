export type VentureCategory =
  | 'Active'
  | 'Mobile & IoT'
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
  'Mobile & IoT',
  'FinTech & Capital',
  'Advisory & Incubation',
];

export const VERIFIED_VENTURES: VerifiedVenture[] = [
  {
    id: 'astute-systems',
    name: 'Astute Systems Technology Pvt. Ltd.',
    timeline: 'Aug 2003 – Present',
    statusLabel: 'Active',
    isActive: true,
    categories: ['Active', 'Mobile & IoT'],
    sector: 'Mobile VAS & On-Device Portals',
    summary:
      'Engineered mobile value-added services and On-Device Portals (ODPs) for 8+ telecom operators, reaching 16M+ registered users across Tata DoCoMo, MTS, and PT Bakrie.',
    detailedNotes: [
      'Core founding technology pillar of the Astute Group co-founded by Jay (Kumar) Jain and Vijay Jain.',
      'Scaled mobile VAS and ODP deployments across 8+ telecommunications carriers in India and Indonesia (including Tata DoCoMo, MTS, and PT Bakrie).',
      'Verified active MCA directorship record under DIN 00054343.',
    ],
    identifier: 'MCA Active Record · DIN 00054343',
    sourceName: 'ZaubaCorp & Astute Systems',
    sourceUrl: 'https://astutesystemstech.com/',
  },
  {
    id: 'm-adcall',
    name: 'M-AdCall Digital Media Pvt. Ltd.',
    timeline: 'Mar 2012 – Present',
    statusLabel: 'Active',
    isActive: true,
    categories: ['Active', 'Mobile & IoT'],
    sector: 'Opt-In Pre-Call Video AdTech',
    summary:
      'Pre-call and pre-app opt-in HD mobile video advertising and free-talktime rewards platform reaching 7.6M+ users and serving 100M+ HD ads.',
    detailedNotes: [
      'Pioneered opt-in pre-call and pre-app HD video advertising coupled with mobile talktime rewards.',
      'Surpassed 7.6M+ users and 100M+ HD video ad impressions.',
      'Winner of the IAMAI 2015 Digital Startup of the Year award (reported by The Economic Times).',
    ],
    identifier: 'Award: IAMAI 2015 Digital Startup of the Year',
    sourceName: 'The Economic Times & m-AdCall',
    sourceUrl:
      'https://m.economictimes.com/small-biz/startups/m-adcall-wins-digital-startup-of-the-year-award/articleshow/45967322.cms',
  },
  {
    id: 'shark-vision',
    name: 'Shark Vision Technologies Pvt. Ltd. (formerly M-Apps / Astute Energy)',
    timeline: '2012 – Present',
    statusLabel: 'Active',
    isActive: true,
    categories: ['Active', 'Mobile & IoT'],
    sector: 'Power-Sector IoT & App Labs Origin',
    summary:
      'Originated in mobile app training and labs (m-apps training, m-appsLab) before pivoting into power-sector IoT for substation data acquisition and transformer monitoring in Madhya Pradesh.',
    detailedNotes: [
      'Corporate evolution across M-Apps Education / Tech Lab → Astute Energy → Shark Vision Technologies Pvt. Ltd.',
      'Pivoted from tier-2 mobile developer training and app labs into critical utility infrastructure telemetry.',
      'Deployed substation data acquisition and transformer monitoring IoT systems across Madhya Pradesh.',
    ],
    identifier: 'CIN: U40100MP2012PTC029433',
    sourceName: 'ZaubaCorp MCA Filings',
    sourceUrl:
      'https://www.zaubacorp.com/SHARK-VISION-TECHNOLOGIES-PRIVATE-LIMITED-U40100MP2012PTC029433',
  },
  {
    id: 'niraga-capital',
    name: 'Niraga Capital Pvt. Ltd.',
    timeline: 'Jan 2023 – Present',
    statusLabel: 'Active',
    isActive: true,
    categories: ['Active', 'FinTech & Capital', 'Advisory & Incubation'],
    sector: 'Corporate Finance & Transaction Advisory',
    summary:
      'Corporate finance and transaction advisory firm executing M&A, equity and debt fundraising, real estate financing, and pre-IPO advisory across Indore, Mumbai, and the UAE.',
    detailedNotes: [
      'Dedicated corporate finance and M&A arm connected within the three-pillar Rethinkers group structure.',
      'Provides end-to-end execution for mergers & acquisitions, equity/debt syndication, real estate financing, and pre-IPO readiness.',
      'Operates offices in Indore (Vikram Tower, Sapna-Sangeeta Road), Mumbai, and the UAE.',
    ],
    identifier: 'Offices: Indore · Mumbai · UAE',
    sourceName: 'Niraga Capitals Pvt. Ltd.',
    sourceUrl: 'https://niraga.com/about.html',
  },
  {
    id: 'rethinkers-advisory',
    name: 'Rethinkers Advisory LLP',
    timeline: 'Active Brand Banner',
    statusLabel: 'Active',
    isActive: true,
    categories: ['Active', 'Advisory & Incubation'],
    sector: 'Venture Studio, Incubation & Family Advisory',
    summary:
      'Indore-based startup venture studio, operator of the Madhya Pradesh Government’s Crystal IT Park (SRIJAN) incubation centre, SPV structuring partner, and family-business strategic advisory firm.',
    detailedNotes: [
      'Promoted by the Astute Group and led by CEO Jay (Kumar) Jain.',
      'Managed the Madhya Pradesh Government’s Crystal IT Park incubation centre (SRIJAN) in Indore.',
      'Advises family business houses on next-gen venture building, modernization, SPV structuring, and generational handovers.',
    ],
    identifier: 'Indore HQ · Venture Studio & Advisory',
    sourceName: 'eChai Ventures & ChangeForLife',
    sourceUrl: 'https://echai.ventures/grid/indore/rethinkers',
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
    id: 'm-design-guru',
    name: 'm-design guru',
    timeline: '2010s',
    statusLabel: 'Brand',
    isActive: false,
    categories: ['Mobile & IoT'],
    sector: 'Mobile UI/UX Design & Digital Content',
    summary:
      'Mobile UI/UX design and digital content venture co-founded under the Astute / m-apps operating umbrella.',
    detailedNotes: [
      'Focused on mobile interface design systems and digital content services supporting early mobile application ecosystems.',
      'Documented across official founder profiles under the Astute Group and m-AdCall banner.',
    ],
    identifier: 'Group Umbrella: Astute / m-apps',
    sourceName: 'm-AdCall Founder Profile',
    sourceUrl: 'https://m-adcall.com/jay-jain-profile/',
  },
  {
    id: 'rethink-mobility',
    name: 'Rethink Mobility Pvt. Ltd.',
    timeline: 'Oct 2014',
    statusLabel: 'Historical Entity',
    isActive: false,
    categories: ['Mobile & IoT', 'Advisory & Incubation'],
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
    title: 'Family Business Next-Gen Venture & Handover',
    sector: 'Industrial & Traditional Family House',
    pillarFocus: 'Rethinkers Advisory LLP · Anekantfication & 3Ps',
    inflectionPoint:
      'Multi-generational promoter group seeking to launch a technology-led adjacent vertical for next-gen leaders while structuring governance and smooth operational handover.',
    clustersInvolved: ['Family Offices', 'Operators & Advisors', 'AI & Technology'],
  },
  {
    id: 'mandate-incubation-scale',
    title: 'Tier-2 Incubation & Venture-Building Cohort',
    sector: 'Government / Institutional Ecosystem (SRIJAN)',
    pillarFocus: 'Rethinkers Advisory LLP · Astute Group',
    inflectionPoint:
      'Early-stage technical founders in Central India needing structured product mentorship, engineering talent pairing, and institutional capital readiness.',
    clustersInvolved: ['Founders', 'Operators & Advisors', 'Investors & VCs'],
  },
  {
    id: 'mandate-spv-consortium',
    title: 'Corporate Consortium & SPV Capital Structuring',
    sector: 'Cross-Enterprise Infrastructure & Growth',
    pillarFocus: 'Rethinkers Advisory LLP · Niraga Capital Pvt. Ltd.',
    inflectionPoint:
      'Promoter consortium requiring idea valuation, Special Purpose Vehicle (SPV) design, and institutional equity or debt execution across Indore and Mumbai.',
    clustersInvolved: ['Corporates', 'Family Offices', 'Investors & VCs'],
  },
  {
    id: 'mandate-ma-preipo',
    title: 'M&A & Pre-IPO Capital Advisory',
    sector: 'Mid-Market Growth Enterprise',
    pillarFocus: 'Niraga Capital Pvt. Ltd.',
    inflectionPoint:
      'Profitable scaling company evaluating strategic acquisitions, growth balance-sheet syndication, or pre-IPO readiness with cross-border UAE/Mumbai capital access.',
    clustersInvolved: ['Corporates', 'Investors & VCs', 'Founders'],
  },
];
