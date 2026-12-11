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
  footprint: 'Indore · Mumbai · UAE',
  mcaDin: '00054343',
  heroHeadline: 'Some Problems Need More Than Advice.',
  heroHeadlineAccent: 'They Need the Right People.',
  heroLead:
    'A consulting and capital advisory firm for startup founders, fund managers and family business houses: startup fundraising, Fund of Funds setup and family office advisory.',
  boilerplate:
    'Rethinkers Advisory LLP is an Indore-based consulting and capital advisory firm specialising in startup fundraising, Fund of Funds (FoF) setup and advisory, and family office setup. It is promoted by the Astute Group and led by CEO Jay (Kumar) Jain. Operating across Indore, Mumbai, and the UAE, the firm connects founders, institutional capital, family offices, operators, and enterprises across 5,200+ core cluster nodes and 6,000+ network relationships.',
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
  { label: 'Stages', value: 'Seed to Growth' },
  { label: 'Mandates', value: 'Equity, Debt & SPV Structuring' },
  { label: 'Funds', value: 'Fund of Funds & LP/GP Strategy' },
  { label: 'Families', value: 'Family Office Setup & Governance' },
];
