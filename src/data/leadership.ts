export interface InstitutionalBoard {
  id: string;
  organization: string;
  role: string;
  featured?: boolean;
  description: string;
  sourceUrl?: string;
}

export interface OperatorArchetype {
  title: string;
  description: string;
}

export const LEADER_PROFILE = {
  name: 'Jay (Kumar) Jain',
  title: 'CEO, Rethinkers Advisory LLP · Co-Founder, Astute Group',
  din: '00054343',
  coFounderLinkage: 'Co-Founded Astute Group alongside Vijay Jain',
  bio:
    'A serial entrepreneur, angel investor, and founder’s coach who entered business at age 14. Over 20+ years he has founded and advised businesses, held a founding-stage leadership role in consumer FinTech (Social Worth / EarlySalary, 2015–17), run government incubation at Crystal IT Park (SRIJAN), and advised 35+ startup mandates on fundraising and M&A.',
  credentials: [
    'Entered entrepreneurship at age 14; 20+ years founding, advising and backing businesses',
    'Master’s in Finance & CA (Inter) qualification',
    'IIM Indore Orientation Program credential',
    'Author of “Magic of AI in 6 letters & a GSheet!”',
    'MCA Director Identification Number: DIN 00054343',
    'Co-Founder of Astute Group alongside Vijay Jain',
  ],
};

export const INSTITUTIONAL_BOARDS: InstitutionalBoard[] = [
  {
    id: 'tie-indore',
    organization: 'TiE Indore / TiE Madhya Pradesh',
    role: 'Immediate Past President & Board Member',
    featured: true,
    description:
      'Leadership at a Category A TiE chapter with 100+ Charter Members, selected to host the 11th TiE Global Summit (2026) in Indore—bridging Central India founders, family business houses, and global investors.',
    sourceUrl: 'https://indore.tie.org/about/',
  },
  {
    id: 'niti-aayog',
    organization: 'NITI Aayog',
    role: 'Mentor of Change',
    description:
      'National mentorship supporting young innovators, problem-solving culture, and early-stage entrepreneurial thinking.',
  },
  {
    id: 'aic-prestige',
    organization: 'AIC-Prestige Inspire Foundation',
    role: 'Startup Mentor',
    description:
      'Atal Incubation Centre mentorship guiding founders across product validation, business model framing, and capital readiness.',
    sourceUrl: 'https://aic-prestigeinspirefoundation.in/mentors/',
  },
  {
    id: 'pibm-indore',
    organization: 'Prestige Institute of Business Management (PIBM Indore)',
    role: 'Governing & Advisory Board Member',
    description:
      'Institutional governance and industry alignment bridging management academia, family enterprises, and emerging ventures.',
    sourceUrl: 'https://pibmindore.ac.in/Governing-Board-Advisory-Board.html',
  },
  {
    id: 'ledx',
    organization: 'LedX',
    role: 'Leadership & Advisory Team',
    description:
      'Strategic consulting, fundraising advisory, and Advisory Board leadership for an online legal education platform imparting practical legal courses and certifications across India.',
    sourceUrl: 'https://courses.ledx.law/our_team/jay-jain/',
  },
];

export const OPERATOR_BENCH: OperatorArchetype[] = [
  {
    title: 'Seasoned Founders',
    description:
      'Entrepreneurs who have raised capital, built businesses and lived through real operating cycles.',
  },
  {
    title: 'Investor & Fund Network',
    description:
      'VC funds, angel platforms and investors we work with on startup fundraising and Fund of Funds mandates.',
  },
  {
    title: 'Corporate Finance & M&A Leads',
    description:
      'Transaction specialists handling valuations, SPV structuring, equity/debt raises, and pre-IPO readiness.',
  },
  {
    title: 'Institutional & Academic Mentors',
    description:
      'Ecosystem charter members, NITI Aayog mentors, and governing board leaders strengthening startup and family-office governance.',
  },
];
