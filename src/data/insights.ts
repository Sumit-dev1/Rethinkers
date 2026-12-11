export interface EditorialEssay {
  slug: string;
  title: string;
  category: 'Capital Advisory' | 'Anekantfication' | 'Family Business & Capital';
  readTime: string;
  dateLabel: string;
  excerpt: string;
  keyTakeaways: string[];
  sections: {
    heading: string;
    paragraphs: string[];
  }[];
}

export interface PressRecord {
  id: string;
  publication: string;
  title: string;
  category: string;
  description: string;
  url: string;
}

export const EDITORIAL_ESSAYS: EditorialEssay[] = [
  {
    slug: 'why-problems-need-the-right-people',
    title: 'Some Problems Need More Than Advice: Why Convergence Beats Slide Decks',
    category: 'Capital Advisory',
    readTime: '5 min read',
    dateLabel: 'Rethinkers Practice Note',
    excerpt:
      'Strategic advice without investor readiness, sound structure, and counterparty trust rarely changes outcomes. Durable capital decisions happen when founders, funds, and family capital share the same room.',
    keyTakeaways: [
      'Founders raise better when financial models, valuation, and data rooms are ready before the first investor meeting.',
      'Fund of Funds and family office structures work when institutional and family capital reach the right early-stage funds.',
      'Government incubation programmes like Crystal IT Park (SRIJAN) thrive when paired with active operator mentorship.',
    ],
    sections: [
      {
        heading: 'The Gap Between Diagnosis and Execution',
        paragraphs: [
          'Established family business houses and ambitious founders rarely suffer from a shortage of high-level opinions. What stalls progress is the absence of the exact people needed to convert strategy into closed rounds, structured vehicles, and well-governed family capital.',
          'When an enterprise attempts to modernize a legacy line of business—or a startup attempts to scale out of an unorganized market—advice on paper dissolves quickly unless investor readiness, governance discipline, and transaction structuring are present at the table.',
        ],
      },
      {
        heading: 'Founders, Funds and Family Capital in One Room',
        paragraphs: [
          'Operating out of Indore—Central India’s primary startup and commercial hub—has proved a simple thesis across more than twenty years: founders, fund managers, and family business houses make better capital decisions when they are introduced through a trusted, well-prepared process.',
          'Across 35+ startup mandates, the pattern holds: preparation, structure, and the right introductions matter as much as the size of the cheque.',
        ],
      },
      {
        heading: 'Integrating Advisory, Incubation, and Capital',
        paragraphs: [
          'By linking Rethinkers Advisory LLP’s fundraising, Fund of Funds and family office advisory with its Crystal IT Park (SRIJAN) incubation experience across Indore, Mumbai, and the UAE, mandates move from framing to execution under a single aligned architecture.',
        ],
      },
    ],
  },
  {
    slug: 'anekantfication-multifold-decisions',
    title: 'Deciding with Anekantfication: Multifold Thinking for Complex Transitions',
    category: 'Anekantfication',
    readTime: '6 min read',
    dateLabel: 'Philosophy Monograph',
    excerpt:
      'Grounded in “वस्तु का स्वरूप ही अनेकांतमय है”, Anekantfication is a disciplined lateral-thinking method for testing high-stakes business and family-office decisions across multiple perspectives before committing.',
    keyTakeaways: [
      'Rational economics alone misses human, family, and cross-industry pattern shifts.',
      'Anekantfication requires examining a decision simultaneously as founder, customer, family steward, and capital allocator.',
      'Durable outcomes must balance Professional execution, Parivaar (Family) stewardship, and Personal clarity.',
    ],
    sections: [
      {
        heading: 'The Nature of Reality Is Multifold',
        paragraphs: [
          'The aphorism “वस्तु का स्वरूप ही अनेकांतमय है” reminds leaders that any complex reality contains multiple valid truths simultaneously. A proposed expansion, acquisition, or generational handover looks fundamentally different depending on whether you view it from the seat of the promoter, the next-generation leader, the institutional lender, or the customer.',
          'Single-lens optimization is the quiet root of strategic failure. Optimizing solely for near-term valuation damages governance; protecting legacy habits without lateral adaptation erodes relevance.',
        ],
      },
      {
        heading: 'Think Rationally. Rethink Laterally. Decide with Anekantfication.',
        paragraphs: [
          'In practice, our framework follows three deliberate movements. First, think rationally: strip away hype and test unit economics, balance-sheet realities, and legal structure. Second, rethink laterally: borrow proven models from adjacent sectors and other capital markets before settling on a structure.',
          'Third, decide with Anekantfication: integrate all stakeholder perspectives into one resilient decision architecture.',
        ],
      },
      {
        heading: 'Holding Across The 3Ps',
        paragraphs: [
          'Every high-conviction decision is tested against The 3Ps: Professional rigor, Parivaar (Family) harmony and legacy stewardship, and Personal clarity. When an inflection point honors all three horizons, execution compounds without regret.',
        ],
      },
    ],
  },
  {
    slug: 'family-businesses-next-gen-ventures',
    title: 'Setting Up the Family Office: Modernizing Legacy and Allocating to Startups',
    category: 'Family Business & Capital',
    readTime: '5 min read',
    dateLabel: 'Family Office Advisory',
    excerpt:
      'How established family business houses set up structured family offices, allocate to startups and funds, modernize the legacy business, and plan orderly generational handovers.',
    keyTakeaways: [
      'Next-generation leaders build real conviction when given a structured family office mandate rather than passive titles.',
      'Family-office allocations into startups and early-stage funds benefit from a clear investment policy and operator diligence.',
      'Generational handovers succeed when professionalization and Parivaar trust move in lockstep.',
    ],
    sections: [
      {
        heading: 'Beyond Succession as an Administrative Event',
        paragraphs: [
          'For multi-generational Indian business families, succession is rarely solved by transferring shareholding alone. Next-generation promoters frequently want to build modern, technology-enabled businesses while respecting the discipline that built the core enterprise.',
          'Rethinkers advises family houses on setting up structured family offices alongside legacy modernization—giving younger leaders an accountable investment and governance mandate supported by experienced advisors.',
        ],
      },
      {
        heading: 'Allocating Family Capital to Startups and Funds',
        paragraphs: [
          'Deploying family-office capital into startups or early-stage VC funds requires more than passive syndicate participation. Through an investment policy, direct startup allocation, Fund of Funds exposure, and Special Purpose Vehicles (SPVs), family offices gain structured governance and clearer risk boundaries.',
          'As holdings mature into growth rounds, acquisitions, or pre-IPO milestones, Rethinkers helps the family office review each step against its investment policy and governance.',
        ],
      },
    ],
  },
];

export const VERIFIED_PRESS_LINKS: PressRecord[] = [
  {
    id: 'changeforlife',
    publication: 'ChangeForLife',
    title: 'Building Beyond the Blueprint: The Entrepreneurial Journey of Jay Kumar Jain',
    category: 'Founder Profile (Nov 6, 2026)',
    description:
      'In-depth editorial profile documenting Jay Kumar Jain’s journey from starting business at age 14 to Astute Group, Rethinkers Advisory LLP, Anekantfication, and The 3Ps.',
    url: 'https://changeforlife.in/story/building-beyond-the-blueprint-the-entrepreneurial-journey-of-jay-kumar-jain',
  },
  {
    id: 'echai-rethinkers',
    publication: 'eChai Ventures',
    title: 'Rethinkers Advisory LLP — Indore Ecosystem & Crystal IT Park Profile',
    category: 'Startup Ecosystem Directory',
    description:
      'Official ecosystem profile highlighting Rethinkers Advisory LLP’s advisory work and Crystal IT Park (SRIJAN) incubation operations in Indore.',
    url: 'https://echai.ventures/grid/indore/rethinkers',
  },
  {
    id: 'tie-indore',
    publication: 'TiE Indore',
    title: 'Board Leadership & Heartland Startup Boom Report (11th TiE Global Summit 2026)',
    category: 'Institutional Ecosystem',
    description:
      'TiE Indore board listing and Central India startup ecosystem overview featuring Category A chapter milestones and 2026 Global Summit hosting.',
    url: 'https://indore.tie.org/about/',
  },
  {
    id: 'pibm-aic',
    publication: 'PIBM Indore & AIC-Prestige',
    title: 'Governing & Advisory Board · Startup Mentor Roster',
    category: 'Academic & Incubation Governance',
    description:
      'Public governing board and startup mentor directories confirming Jay Kumar Jain’s institutional roles in Indore.',
    url: 'https://pibmindore.ac.in/Governing-Board-Advisory-Board.html',
  },
];
