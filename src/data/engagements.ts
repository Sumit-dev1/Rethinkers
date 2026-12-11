/**
 * Every engagement shown on /mandates (Figma Screen/AllMandates, Handoff v3).
 * Source: companies & investors list v5. Client mandates = rows 1–36 (minus row 19,
 * "Ananta resort", whose sector and URL don't match) plus row 46 (Kisah). Rows 37–45
 * are the investor & fund network. Each mandate sits in at most one filter tab;
 * consulting-only mandates (M1xchange, Izzhaar) appear under "All" only.
 * Outcomes are scope/role wording only — no invented money figures.
 */

export type EngagementType = 'Group venture' | 'Fundraising' | 'M&A' | 'Enterprise' | 'Consulting';
export type EngagementCategory = 'group' | 'fundraising' | 'ma' | 'enterprise';

export interface Engagement {
  name: string;
  engagement: EngagementType;
  sector: string;
  summary: string;
  role: string;
  /** Filter tabs this engagement appears under (besides "All"). */
  categories: EngagementCategory[];
}

const GROWTH = 'Growth capital structuring & investor outreach';

export const GROUP_VENTURES: Engagement[] = [
  { name: 'Astute Systems Technology', engagement: 'Group venture', sector: 'Mobile & telecom', summary: 'Mobile VAS and On-Device Portals for 8+ telcos, reaching 16M+ registered users.', role: 'Founded and built by the group · 2003 – present', categories: ['group'] },
  { name: 'M-AdCall Digital Media', engagement: 'Group venture', sector: 'Ad-tech', summary: 'Pre-call video ads with 7.6M+ users. IAMAI Startup of the Year 2015.', role: 'Co-founded under the Astute umbrella · 2012 – present', categories: ['group'] },
  { name: 'Shark Vision Technologies', engagement: 'Group venture', sector: 'Energy IoT', summary: 'Began as m-apps training labs, then pivoted to substation and transformer monitoring in MP.', role: 'Founded by the group · 2012 – present', categories: ['group'] },
  { name: 'm-design guru', engagement: 'Group venture', sector: 'Design', summary: 'Mobile UI/UX design and digital content venture.', role: 'Co-founded under the Astute umbrella', categories: ['group'] },
  { name: 'Social Worth Technologies', engagement: 'Group venture', sector: 'Fintech', summary: 'Consumer lending platform (EarlySalary / Fibe).', role: 'Founding-stage leadership role · 2015 – 2017', categories: ['group'] },
  { name: 'Niraga Capital', engagement: 'Group venture', sector: 'Capital advisory', summary: 'M&A, equity and debt fundraising, real estate financing and pre-IPO advisory.', role: 'Sister firm · Indore, Mumbai, UAE · 2023 – present', categories: ['group'] },
];

export const MANDATES: Engagement[] = [
  { name: 'MobiKwik', engagement: 'Enterprise', sector: 'Fintech · Payments', summary: 'Digital payments, UPI and financial services platform.', role: 'Enterprise strategic advisory & partnership execution', categories: ['enterprise'] },
  { name: 'Kasliwal Projects / Kasliwal Group', engagement: 'Enterprise', sector: 'Manufacturing', summary: 'Cookware and homeware manufacturing house.', role: 'Fundraising, Consulting & startup acquisitions', categories: ['enterprise'] },
  { name: 'The SAGE Group', engagement: 'Enterprise', sector: 'Conglomerate', summary: 'Education, healthcare, real estate and infrastructure group.', role: 'Fundraising & Consulting', categories: ['enterprise'] },
  { name: 'E-Savari', engagement: 'Fundraising', sector: 'Electric mobility', summary: 'Electric scooters and e-rickshaws, Indore.', role: 'Fundraising & Consulting', categories: ['fundraising'] },
  { name: 'Xeeed IO', engagement: 'Fundraising', sector: 'AI & technology', summary: 'AI and technology startup.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Fujiyama Power Systems', engagement: 'Fundraising', sector: 'Climate & energy', summary: 'Rooftop solar and power electronics manufacturer.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Medyseva', engagement: 'Fundraising', sector: 'Healthcare', summary: 'Rural healthcare and telemedicine.', role: GROWTH, categories: ['fundraising'] },
  { name: 'O2NAILS', engagement: 'Fundraising', sector: 'Beauty-tech', summary: 'Smart nail printers and beauty-tech.', role: GROWTH, categories: ['fundraising'] },
  { name: 'SensAble', engagement: 'Fundraising', sector: 'AI & accessibility', summary: 'AI wearables for accessibility.', role: GROWTH, categories: ['fundraising'] },
  { name: 'BidWheelz', engagement: 'Fundraising', sector: 'Auto marketplace', summary: 'Online live automobile bidding.', role: GROWTH, categories: ['fundraising'] },
  { name: 'AcadSpace', engagement: 'Fundraising', sector: 'EdTech', summary: 'AI-guided career counselling platform.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Appscrip', engagement: 'M&A', sector: 'Technology', summary: 'Ready-to-deploy app and technology platforms.', role: 'M&A Advisory', categories: ['ma'] },
  { name: 'GROWiT India', engagement: 'Fundraising', sector: 'Agri-tech', summary: 'Protective farming agri-tech.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Aksum Trademart', engagement: 'Fundraising', sector: 'B2B supply chain', summary: 'B2B raw material supply chain.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Study By Janak (SBJ)', engagement: 'Fundraising', sector: 'Fashion', summary: 'Luxury wedding and couture fashion, New Delhi.', role: GROWTH, categories: ['fundraising'] },
  { name: 'TeethFast', engagement: 'Fundraising', sector: 'Dental-tech', summary: 'Digital dental laboratory, Indore.', role: GROWTH, categories: ['fundraising'] },
  { name: 'RapidBox', engagement: 'Fundraising', sector: 'D2C footwear', summary: 'D2C footwear and sportswear.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Dancer Bus', engagement: 'M&A', sector: 'Electric mobility', summary: 'Electric bus manufacturer.', role: 'M&A Advisory', categories: ['ma'] },
  { name: 'Xloud', engagement: 'Fundraising', sector: 'Cloud infrastructure', summary: 'Enterprise cloud infrastructure.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Corpus Enterprises', engagement: 'Fundraising', sector: 'Media-tech', summary: 'OTT, IPTV and media technology.', role: GROWTH, categories: ['fundraising'] },
  { name: 'CardioAxis', engagement: 'Fundraising', sector: 'Medical devices', summary: 'Interventional cardiology medical devices.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Tough Glass India', engagement: 'Fundraising', sector: 'Building materials', summary: 'Architectural and tempered glass processing.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Kabira Mobility', engagement: 'Fundraising', sector: 'Electric mobility', summary: 'Electric motorcycles and scooters.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Easy Build', engagement: 'Fundraising', sector: 'Construction-tech', summary: 'Home construction, architecture and building materials.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Zipaworld', engagement: 'Fundraising', sector: 'Logistics', summary: 'Digital freight forwarding and logistics.', role: GROWTH, categories: ['fundraising'] },
  { name: 'M1xchange', engagement: 'Consulting', sector: 'Fintech · TReDS', summary: 'RBI-licensed TReDS invoice discounting platform.', role: 'Consulting & Sales Partner', categories: [] },
  { name: 'Lawctopus', engagement: 'Fundraising', sector: 'Legal education', summary: 'Legal education, media and careers.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Anubal Fusion', engagement: 'Fundraising', sector: 'Deep-tech', summary: 'Deep-tech startup.', role: GROWTH, categories: ['fundraising'] },
  { name: 'FLY Bharat', engagement: 'Fundraising', sector: 'Experiences', summary: 'Indoor skydiving wind tunnel venture.', role: GROWTH, categories: ['fundraising'] },
  { name: 'HelloWorld', engagement: 'Fundraising', sector: 'Co-living', summary: 'Co-living and accommodation platform.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Atumobile', engagement: 'Fundraising', sector: 'Electric mobility', summary: 'Electric bike manufacturer.', role: GROWTH, categories: ['fundraising'] },
  { name: 'EVOCS (Velloe)', engagement: 'Fundraising', sector: 'Data centers', summary: 'Data center management (India brand: Velloe).', role: 'Consulting, Fundraising & Sales Partner', categories: ['fundraising'] },
  { name: 'Izzhaar', engagement: 'Consulting', sector: 'Premium gifting', summary: 'Premium gifting brand.', role: 'Consulting', categories: [] },
  { name: 'Shortgun', engagement: 'Fundraising', sector: 'Gaming', summary: 'New-age gaming brand.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Nuotech', engagement: 'Fundraising', sector: 'AI transformation', summary: 'AI-native business transformation studio.', role: GROWTH, categories: ['fundraising'] },
  { name: 'Kisah', engagement: 'Fundraising', sector: 'D2C fashion', summary: 'D2C Fashion & Menswear Brand.', role: GROWTH, categories: ['fundraising'] },
];

export const ALL_ENGAGEMENTS: Engagement[] = [...GROUP_VENTURES, ...MANDATES];

/** The six "Recent mandates" featured on the home page, in Figma order. */
export const RECENT_MANDATE_NAMES = ['MobiKwik', 'Kasliwal Projects / Kasliwal Group', 'Appscrip', 'Fujiyama Power Systems', 'M1xchange', 'Medyseva'];
export const RECENT_MANDATES: Engagement[] = RECENT_MANDATE_NAMES.map(
  (n) => MANDATES.find((m) => m.name === n)!
);

export const ALSO_ADVISED = ['E-Savari', 'Kabira Mobility', 'Zipaworld', 'Lawctopus', 'Xloud', 'CardioAxis', 'The SAGE Group'];

/** Investor, fund and platform rows 37–45 of the v5 CSV, in CSV order. */
export const INVESTOR_NETWORK = [
  'CapSavvy Consultants',
  'Morphosis VC',
  'Fundamental VC',
  'Pontaq',
  'Inflection Point Ventures (IPV)',
  'Ecosystem Ventures / Earlyseed Ventures (ESV)',
  'Athera Venture Partners',
  'Seafund',
  'Ravin Sanghvi',
];

export interface FeaturedCase {
  name: string;
  sectorBadge: string;
  periodBadge: string;
  summary: string;
  outcomeValue: string;
  outcomeCaption: string;
  role: string;
}

/** Home "Group track record" cards. Outcomes are reach/scope facts, not money raised. */
export const FEATURED_CASES: FeaturedCase[] = [
  { name: 'Astute Systems', sectorBadge: 'Mobile & telecom', periodBadge: '2003 – present', summary: 'Mobile VAS and On-Device Portals for Tata DoCoMo, MTS and PT Bakrie.', outcomeValue: '16M+', outcomeCaption: 'registered users across 8+ telecom operators', role: 'Founded and built by the group' },
  { name: 'M-AdCall Digital Media', sectorBadge: 'Ad-tech', periodBadge: '2012 – present', summary: 'Opt-in pre-call video ads that rewarded mobile users with free talktime.', outcomeValue: '7.6M+', outcomeCaption: 'users and 100M+ HD ads · IAMAI Startup of the Year 2015', role: 'Co-founded under the Astute umbrella' },
  { name: 'Crystal IT Park (SRIJAN)', sectorBadge: 'Incubation', periodBadge: 'Indore', summary: 'Startup incubation centre of the Madhya Pradesh Government.', outcomeValue: 'MP Govt.', outcomeCaption: 'incubation centre at Crystal IT Park, run by our team', role: 'Incubation operations, mentoring and scaling programs' },
];
