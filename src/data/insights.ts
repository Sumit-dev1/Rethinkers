export interface EditorialEssay {
  slug: string;
  title: string;
  category: 'Venture Building' | 'Anekantfication' | 'Family Business & Capital';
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
    category: 'Venture Building',
    readTime: '5 min read',
    dateLabel: 'Rethinkers Practice Note',
    excerpt:
      'Strategic advice without engineering execution, SPV alignment, and counterparty trust rarely changes outcomes. Durable company building happens when experience, tier-2 talent, and capital share the same room.',
    keyTakeaways: [
      'Pairing experienced founding teams with hungry tier-2 engineering talent creates structural cost and focus advantages.',
      'Venture studios succeed when technology (Astute Group) and capital structuring (Niraga Capital) reinforce advisory.',
      'Government incubation programmes like Crystal IT Park (SRIJAN) thrive when paired with active operator mentorship.',
    ],
    sections: [
      {
        heading: 'The Gap Between Diagnosis and Execution',
        paragraphs: [
          'Established family business houses and ambitious technical founders rarely suffer from a shortage of high-level opinions. What stalls transformation is the absence of the exact people needed to convert strategy into shipped products, structured vehicles, and closed commercial contracts.',
          'When an enterprise attempts to modernize a legacy line of business—or a startup attempts to scale out of an unorganized market—advice on paper dissolves quickly unless engineering leadership, governance discipline, and transaction structuring are present at the table.',
        ],
      },
      {
        heading: 'The Tier-2 Talent & Leadership Equation',
        paragraphs: [
          'Operating out of Indore—Central India’s primary startup and commercial hub—has proved a fundamental thesis across more than twenty years of building Astute Group and Rethinkers ventures: pairing experienced founding teams with driven young engineering talent from tier-2 cities produces resilient businesses with grounded unit economics.',
          'From On-Device Portals serving 16M+ telecom users to substation IoT monitoring in Madhya Pradesh, durable execution comes from combining pragmatic technical talent with seasoned commercial leadership.',
        ],
      },
      {
        heading: 'Integrating Studio, Incubation, and Capital',
        paragraphs: [
          'By linking Astute Group’s engineering heritage, Rethinkers Advisory LLP’s venture studio and Crystal IT Park (SRIJAN) incubation experience, and Niraga Capital’s M&A and fundraising execution across Indore, Mumbai, and the UAE, mandates move from framing to execution under a single aligned architecture.',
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
          'In practice, our framework follows three deliberate movements. First, think rationally: strip away hype and test unit economics, balance-sheet realities, and legal structure. Second, rethink laterally: borrow proven models from adjacent sectors—just as pre-call video rewards disrupted telecom engagement or mobile lab training evolved into power-sector IoT.',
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
    title: 'Modernizing Legacy Enterprises & Launching Next-Gen Ventures',
    category: 'Family Business & Capital',
    readTime: '5 min read',
    dateLabel: 'Family Office Advisory',
    excerpt:
      'How established family business houses balance legacy operating resilience with next-generation technology ventures, structured SPVs, and orderly generational handovers.',
    keyTakeaways: [
      'Next-generation leaders build real conviction when given structured venture mandates rather than passive titles.',
      'Family-office investments into emerging technology benefit from operator diligence and SPV governance.',
      'Generational handovers succeed when professionalization and Parivaar trust move in lockstep.',
    ],
    sections: [
      {
        heading: 'Beyond Succession as an Administrative Event',
        paragraphs: [
          'For multi-generational Indian business families, succession is rarely solved by transferring shareholding alone. Next-generation promoters frequently want to build modern, technology-enabled businesses while respecting the discipline that built the core enterprise.',
          'Rethinkers advises family houses on launching structured next-gen ventures alongside legacy modernization—giving younger leaders an accountable operating arena supported by experienced venture builders.',
        ],
      },
      {
        heading: 'Aligning Family Capital with Emerging Technology',
        paragraphs: [
          'Deploying family-office capital into startups or emerging tech requires more than passive syndicate participation. Through corporate consortium design, idea valuation, and Special Purpose Vehicles (SPVs), family offices gain structured governance and clearer risk boundaries.',
          'When transactions mature into growth rounds, acquisitions, or pre-IPO milestones, Niraga Capital provides institutional M&A, debt/equity syndication, and real estate financing support across Indore, Mumbai, and the UAE.',
        ],
      },
    ],
  },
];

export const VERIFIED_PRESS_LINKS: PressRecord[] = [
  {
    id: 'et-madcall',
    publication: 'The Economic Times',
    title: 'M-AdCall Wins Digital Startup of the Year Award (IAMAI 2015)',
    category: 'National Business Press',
    description:
      'Coverage of M-AdCall Digital Media Pvt. Ltd. winning IAMAI 2015 Digital Startup of the Year recognition for its opt-in mobile video ad platform.',
    url: 'https://m.economictimes.com/small-biz/startups/m-adcall-wins-digital-startup-of-the-year-award/articleshow/45967322.cms',
  },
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
    title: 'Rethinkers Advisory LLP — Indore Venture Studio & Crystal IT Park Profile',
    category: 'Startup Ecosystem Directory',
    description:
      'Official ecosystem profile highlighting Rethinkers Advisory LLP’s venture-building work and Crystal IT Park (SRIJAN) incubation operations in Indore.',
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
    id: 'niraga-ma',
    publication: 'Niraga Capitals Pvt. Ltd.',
    title: 'Corporate Finance, M&A & Pre-IPO Advisory Across Indore, Mumbai & UAE',
    category: 'Sister Corporate Finance Arm',
    description:
      'Official overview of Niraga Capital’s M&A, fundraising, real estate financing, and transaction advisory mandate.',
    url: 'https://niraga.com/merger.html',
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
