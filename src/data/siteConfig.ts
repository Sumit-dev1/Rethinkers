export interface CapabilityItem {
  label: string;
  value: string;
}

export const SITE_CONFIG = {
  brandName: 'Rethinkers Advisory LLP',
  shortName: 'Rethinkers',
  tagline: 'Think rationally. Rethink laterally. Decide with Anekantfication.',
  sutraDevanagari: '“वस्तु का स्वरूप ही अनेकांतमय है”',
  sutraTranslation: 'The very nature of reality is multifold — root principle of Anekanta',
  headquarters: 'Indore, Madhya Pradesh, India',
  niragaIndoreOffice: 'Vikram Tower, Sapna-Sangeeta Road, Indore',
  footprint: 'Indore · Mumbai · UAE',
  mcaDin: '00054343',
  heroHeadline: 'Some Problems Need More Than Advice.',
  heroHeadlineAccent: 'They Need the Right People.',
  heroLead:
    'A venture studio and strategic advisory firm in Indore. We build technology-led startups from ideation to exit, and advise family business houses on modernization, capital, and generational transitions.',
  boilerplate:
    'Rethinkers Advisory LLP is an Indore-based startup venture studio, incubation operator, and strategic management advisory firm promoted by the Astute Group and led by CEO Jay (Kumar) Jain. Operating alongside sister corporate finance firm Niraga Capital Pvt. Ltd. across Indore, Mumbai, and the UAE, the group connects founders, institutional capital, family offices, operators, and enterprises across 5,200+ core cluster nodes and 6,000+ network relationships.',
} as const;

/**
 * Optional real contact address, supplied through VITE_CONTACT_EMAIL at build time.
 * Nothing is rendered unless it is set — no placeholder address is ever shown.
 */
export const CONTACT_EMAIL: string | undefined =
  (import.meta.env.VITE_CONTACT_EMAIL as string | undefined)?.trim() || undefined;

/**
 * Qualitative focus strip. Wording is limited to what the firm's existing content
 * already states; swap for verified figures when they are available.
 */
export const CAPABILITY_STRIP: CapabilityItem[] = [
  { label: 'Stages', value: 'Ideation to Exit' },
  { label: 'Mandates', value: 'Equity, Debt & SPV Structuring' },
  { label: 'Execution', value: 'Product & AI Engineering' },
  { label: 'Model', value: 'Integrated Advisory + Build' },
];
