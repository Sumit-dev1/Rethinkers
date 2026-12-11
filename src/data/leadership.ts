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
  coFounderLinkage: 'Co-Founded Astute Group & Viha Tech Advisory alongside Vijay Jain',
  bio:
    'A serial entrepreneur, angel investor, and founder’s coach who entered business at age 14. Over 20+ years, he has built and advised ventures spanning telecom VAS (16M+ users), mobile video advertising (m-AdCall), power-sector IoT (Shark Vision / Astute Energy), consumer FinTech (early Director/Designated Partner at Social Worth / EarlySalary), government incubation at Crystal IT Park (SRIJAN), and M&A advisory alongside Niraga Capital.',
  credentials: [
    'Entered entrepreneurship at age 14; 20+ years building and scaling technology ventures',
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
    id: 'viha-tech',
    organization: 'Viha Tech Software Solutions',
    role: 'Advisory Board Member',
    description:
      'Strategic software and technology advisory alongside Astute Group co-founder Vijay Jain.',
    sourceUrl: 'https://vihatech.co/company/advisory',
  },
];

export const OPERATOR_BENCH: OperatorArchetype[] = [
  {
    title: 'Seasoned Founders',
    description:
      'Entrepreneurs who have navigated zero-to-one product builds, telecom/enterprise distribution, and real operating cycles.',
  },
  {
    title: 'Tier-2 Engineering Talent',
    description:
      'Young technical builders from Central India paired with experienced leadership teams to disrupt unorganized markets.',
  },
  {
    title: 'Corporate Finance & M&A Leads',
    description:
      'Transaction specialists via Niraga Capital handling valuations, SPV structuring, equity/debt raises, and pre-IPO readiness.',
  },
  {
    title: 'Institutional & Academic Mentors',
    description:
      'Ecosystem charter members, NITI Aayog mentors, and governing board leaders strengthening startup and family-office governance.',
  },
];
