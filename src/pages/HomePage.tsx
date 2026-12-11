import { Check, Cpu, Layers, TrendingUp, type LucideIcon } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { INQUIRY_FORM_PATH } from '../components/layout/navLinks';
import { FeaturedCaseCard } from '../components/shared/MandateCard';
import { MandateCarousel } from '../components/shared/MandateCarousel';
import { MilestoneItem } from '../components/shared/MilestoneItem';
import { SectionHeader, SubHead } from '../components/shared/SectionHeader';
import { Badge, type BadgeTone } from '../components/ui/Badge';
import { ButtonLink } from '../components/ui/Button';
import { CONTACT_EMAIL, SITE_CONFIG } from '../data/siteConfig';
import { ALSO_ADVISED, FEATURED_CASES, MANDATES, RECENT_MANDATES } from '../data/engagements';

// Mandates not named on the home page, counted from the data so it never drifts.
const MORE_MANDATES = MANDATES.length - RECENT_MANDATES.length - ALSO_ADVISED.length;

/* ── Content (Figma Screen/Home, Handoff v3) ─────────────────────────────── */

const PILLARS: { index: string; name: string; badge: string; tone: BadgeTone; body: string; highlight?: boolean }[] = [
  { index: '01', name: 'Astute Group', badge: 'Since 2003', tone: 'neutral', body: 'Technology and product engineering. Mobile VAS and On-Device Portals that reached 16M+ users.' },
  { index: '02', name: 'Rethinkers Advisory', badge: 'Studio', tone: 'saffron', body: 'Venture building, Crystal IT Park incubation and family-business strategy.', highlight: true },
  { index: '03', name: 'Niraga Capital', badge: 'Since 2023', tone: 'mint', body: 'M&A, equity and debt fundraising, and pre-IPO advisory.' },
];

const METRICS: { value: string; caption: string; bar: string }[] = [
  { value: '14', caption: 'ventures launched across the group', bar: 'bg-saffron' },
  { value: '16M+', caption: 'users reached on Astute platforms', bar: 'bg-mint' },
  { value: '20+', caption: 'years of founder track record', bar: 'bg-brand' },
  { value: '35+', caption: 'startup mandates advised', bar: 'bg-saffron' },
];

const CAPABILITIES: { icon: LucideIcon; iconBg: string; owner: string; title: string; lead: string; bullets: string[]; footer: string }[] = [
  {
    icon: Layers,
    iconBg: 'bg-saffron-subtle',
    owner: 'Rethinkers Advisory',
    title: 'Venture Studio',
    lead: 'End-to-end venture building, from first idea to exit.',
    bullets: [
      'Zero-to-one ideation, architecture and team assembly',
      'Founding teams paired with tier-2 engineering talent',
      'Incubation at Crystal IT Park (SRIJAN), Indore',
      'Idea valuation, SPV structuring and consortium design',
    ],
    footer: 'Delivered by Rethinkers Advisory LLP',
  },
  {
    icon: TrendingUp,
    iconBg: 'bg-mint-subtle',
    owner: 'Rethinkers × Niraga Capital',
    title: 'Strategic & Capital Advisory',
    lead: 'Guidance for family business houses and growth-stage founders.',
    bullets: [
      'Next-gen leaders launching tech-led ventures',
      'Modernizing and scaling legacy family businesses',
      'Equity and debt fundraising, M&A and pre-IPO readiness',
      'Generational handovers balanced across the 3Ps',
    ],
    footer: 'Capital execution with Niraga Capital Pvt. Ltd.',
  },
  {
    icon: Cpu,
    iconBg: 'bg-brand-subtle',
    owner: 'Astute Group',
    title: 'Tech & AI Execution',
    lead: 'Product engineering that has shipped at telecom scale since 2003.',
    bullets: [
      'Mobile VAS and On-Device Portals for 8+ telcos',
      'Pre-call video ad platform with 100M+ HD ads served',
      'Energy IoT for substation and transformer monitoring',
      'Practical AI and digital tooling for operating businesses',
    ],
    footer: 'Engineered by Astute Group',
  },
];

const PROFILES = [
  {
    initials: 'JJ',
    name: 'Jay (Kumar) Jain',
    title: 'CEO, Rethinkers Advisory LLP · Co-Founder, Astute Group',
    bio: 'Serial entrepreneur, angel investor and founders’ coach who started in business at 14.',
    chips: ["Master's in Finance", 'CA (Inter)', 'IIM Indore OP'],
    credentials: [
      'Immediate Past President, TiE Indore',
      'Mentor of Change, NITI Aayog',
      'Governing & Advisory Board, PIBM Indore',
      'Author, “Magic of AI in 6 letters & a GSheet!”',
    ],
  },
  {
    initials: 'VJ',
    name: 'Vijay Jain',
    title: 'Co-Founder, Astute Group',
    bio: 'Co-founded the group’s technology and product engineering pillar in 2003.',
    chips: ['Astute Group', 'Since 2003'],
    credentials: [
      'Co-founder, Astute Systems Technology',
      'Advisory Board, Viha Tech Software Solutions',
      'Mobile VAS platforms for 8+ telecom operators',
    ],
  },
];

const MILESTONES = [
  { year: '2003', title: 'Astute Systems founded', detail: 'Mobile VAS and On-Device Portals for 8+ telcos.' },
  { year: '2012', title: 'M-AdCall launched', detail: 'Named IAMAI Startup of the Year in 2015.' },
  { year: '2023', title: 'Niraga Capital founded', detail: 'M&A, fundraising and pre-IPO advisory.' },
  { year: '2026', title: 'TiE Global Summit in Indore', detail: 'TiE Indore selected to host the 11th edition.' },
];

/* ── Small building blocks ───────────────────────────────────────────────── */

function CheckItem({ children }: { children: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3">
      <span className="flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-mint-subtle" aria-hidden="true">
        <Check className="h-3.5 w-3.5 text-mint-text" strokeWidth={2.5} />
      </span>
      <span className="text-body-sm text-body">{children}</span>
    </li>
  );
}

const SECTION = 'py-16 lg:py-24';

/* ── Page ────────────────────────────────────────────────────────────────── */

export function HomePage() {
  return (
    <>
      <PageMeta
        title="Venture Studio, Strategic Advisory & Capital"
        description="Rethinkers Advisory LLP (Indore, India) builds technology-led startups from ideation to exit and advises family business houses on modernization, capital allocation, and generational transitions."
      />

      {/* Hero */}
      <section className="bg-canvas pb-16 pt-10 lg:pb-16 lg:pt-16" aria-labelledby="hero-title">
        <div className="container-x">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-[minmax(0,1fr)_400px] lg:gap-12 xl:grid-cols-[minmax(0,720px)_minmax(0,1fr)]">
            <div className="flex flex-col gap-6">
              <Badge tone="brand" className="self-start whitespace-normal">
                Venture studio &amp; strategic advisory · Indore
              </Badge>
              <h1 id="hero-title" className="text-m-display text-heading sm:text-[52px] sm:leading-[60px] lg:text-display">
                Some problems need more than advice. They need <span className="accent-italic">the right people.</span>
              </h1>
              <p className="text-m-body-lg text-body lg:text-body-lg">
                We build technology-led startups from ideation to exit, and advise family business houses on
                modernization, capital and generational transitions.
              </p>
              <div className="flex flex-col gap-4">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <ButtonLink to={INQUIRY_FORM_PATH} arrow className="sm:min-h-[56px]">
                    Start a conversation
                  </ButtonLink>
                  <ButtonLink to="/mandates" variant="secondary" className="sm:min-h-[56px]">
                    See our track record
                  </ButtonLink>
                </div>
                <p className="flex items-start gap-3 text-body-sm text-muted">
                  <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-mint" aria-hidden="true" />
                  Led by Jay (Kumar) Jain · Immediate Past President, TiE Indore · NITI Aayog Mentor of Change
                </p>
              </div>
            </div>

            <div className="flex flex-col gap-4 rounded-xl border border-line bg-subtle p-4 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="label text-brand">One group · three pillars</p>
                <p className="text-body-sm text-muted">{SITE_CONFIG.footprint}</p>
              </div>
              <ul className="flex flex-col gap-4">
                {PILLARS.map((p) => (
                  <li
                    key={p.name}
                    className={`flex flex-col gap-3 rounded-lg bg-canvas p-5 ${
                      p.highlight ? 'border-[1.5px] border-brand shadow-raised' : 'border border-line shadow-card'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand-subtle text-label-sm text-brand">
                        {p.index}
                      </span>
                      <h2 className="min-w-0 flex-1 text-h4 text-heading">{p.name}</h2>
                      <Badge tone={p.tone}>{p.badge}</Badge>
                    </div>
                    <p className="text-body-sm text-body">{p.body}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <dl className="mt-12 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-line pt-8 lg:grid-cols-4 lg:gap-8">
            {METRICS.map((m) => (
              <div key={m.caption} className="flex flex-col gap-2">
                <span className={`h-1 w-8 rounded-[2px] ${m.bar}`} aria-hidden="true" />
                <dt className="order-last text-body-sm text-body">{m.caption}</dt>
                <dd className="text-m-metric text-heading lg:text-metric">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Capabilities */}
      <section className={`bg-subtle ${SECTION}`} aria-labelledby="capabilities-title">
        <div className="container-x">
          <SectionHeader
            id="capabilities-title"
            eyebrow="What we do"
            title={'Three pillars.\nOne venture-building engine.'}
            lead="Every mandate draws on the whole group: a venture studio, a capital desk and an engineering team that has shipped at telecom scale."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {CAPABILITIES.map(({ icon: Icon, ...c }) => (
              <article key={c.title} className="flex flex-col gap-6 rounded-xl border border-line bg-canvas p-6 shadow-card lg:p-8">
                <div className="flex items-center gap-4">
                  <span className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-md ${c.iconBg}`} aria-hidden="true">
                    <Icon className="h-6 w-6 text-heading" strokeWidth={2} />
                  </span>
                  <p className="label text-muted">{c.owner}</p>
                </div>
                <div className="flex flex-col gap-3">
                  <h3 className="text-m-h3 text-brand lg:text-h3">{c.title}</h3>
                  <p className="text-body text-body">{c.lead}</p>
                </div>
                <div className="h-px bg-line" aria-hidden="true" />
                <ul className="flex flex-col gap-3">
                  {c.bullets.map((b) => (
                    <CheckItem key={b}>{b}</CheckItem>
                  ))}
                </ul>
                <p className="mt-auto text-body-sm text-muted">{c.footer}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Mandates */}
      <section id="mandates" className={`bg-canvas ${SECTION} scroll-mt-24`} aria-labelledby="mandates-title">
        <div className="container-x flex flex-col gap-10 lg:gap-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <SectionHeader
              id="mandates-title"
              className=""
              eyebrow="Selected mandates & case studies"
              title={'Built, backed and advised\nby the group.'}
              lead="Ventures we built ourselves, and mandates we have taken on for founders, enterprises and family businesses across India."
            />
            <ButtonLink to="/mandates" variant="ghost" arrow className="self-start lg:self-end">
              See all mandates
            </ButtonLink>
          </div>

          <div className="flex flex-col gap-8 lg:gap-12">
            <SubHead title="Group track record" note="Ventures built in-house" />
            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {FEATURED_CASES.map((c) => (
                <FeaturedCaseCard key={c.name} item={c} />
              ))}
            </div>
          </div>

          <div className="flex flex-col gap-8 lg:gap-12">
            <SubHead id="recent-mandates" title="Recent mandates" note="From 35+ startup and enterprise engagements" />
            <MandateCarousel items={RECENT_MANDATES} labelledBy="recent-mandates" />
            <p className="text-body-sm text-muted">Also advised: {ALSO_ADVISED.join(' · ')} · and {MORE_MANDATES} more</p>
          </div>
        </div>
      </section>

      {/* Leadership */}
      <section className={`bg-subtle ${SECTION}`} aria-labelledby="leadership-title">
        <div className="container-x">
          <SectionHeader
            id="leadership-title"
            eyebrow="Leadership & pedigree"
            title={'Operators first.\nTwenty years of building.'}
            lead="The founders have built mobile, digital, IoT and fintech businesses since 2003, with offices across Indore, Mumbai and the UAE."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {PROFILES.map((p) => (
              <article key={p.name} className="flex flex-col gap-6 rounded-xl border border-line bg-canvas p-6 shadow-card lg:p-8">
                <div className="flex items-center gap-4">
                  <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-brand-border bg-brand-subtle text-h4 text-brand" aria-hidden="true">
                    {p.initials}
                  </span>
                  <div className="flex min-w-0 flex-col gap-1">
                    <h3 className="text-h4 text-heading">{p.name}</h3>
                    <p className="text-body-sm text-brand">{p.title}</p>
                  </div>
                </div>
                <p className="text-body text-body">{p.bio}</p>
                <div className="flex flex-wrap gap-2">
                  {p.chips.map((c) => (
                    <Badge key={c} tone="neutral" dot={false}>
                      {c}
                    </Badge>
                  ))}
                </div>
                <div className="h-px bg-line" aria-hidden="true" />
                <ul className="flex flex-col gap-3">
                  {p.credentials.map((c) => (
                    <CheckItem key={c}>{c}</CheckItem>
                  ))}
                </ul>
              </article>
            ))}

            <article className="flex flex-col gap-6 rounded-xl border border-line bg-canvas p-6 shadow-card md:col-span-2 lg:col-span-1 lg:p-8">
              <div className="flex flex-col gap-2">
                <p className="label text-brand">Since 2003</p>
                <h3 className="text-h4 text-heading">Group pedigree</h3>
              </div>
              <ol className="flex flex-col gap-5">
                {MILESTONES.map((m) => (
                  <MilestoneItem key={m.year} {...m} />
                ))}
              </ol>
              <div className="h-px bg-line" aria-hidden="true" />
              <div className="flex flex-col gap-3">
                <p className="label text-muted">Offices</p>
                <div className="flex flex-wrap gap-2">
                  <Badge tone="mint">Indore · HQ</Badge>
                  <Badge tone="neutral" dot={false}>Mumbai</Badge>
                  <Badge tone="neutral" dot={false}>UAE</Badge>
                </div>
              </div>
            </article>
          </div>

          <figure className="mt-10 flex gap-6 rounded-xl bg-brand-subtle px-6 py-8 lg:mt-12 lg:gap-8 lg:px-12 lg:py-10">
            <span className="w-1 shrink-0 rounded-[2px] bg-mint" aria-hidden="true" />
            <div className="flex flex-col gap-3">
              <blockquote className="text-m-h2 text-heading lg:text-h2">&ldquo;{SITE_CONFIG.tagline}&rdquo;</blockquote>
              <figcaption className="text-body text-body">
                Jay Jain&rsquo;s decision framework: weigh every challenge from many perspectives, and balance the 3Ps
                of Professional, Parivaar and Personal life.
              </figcaption>
            </div>
          </figure>
        </div>
      </section>

      {/* Final CTA */}
      <section className={`bg-canvas ${SECTION}`} aria-labelledby="cta-title">
        <div className="container-x">
          <div className="flex flex-col gap-10 rounded-xl bg-brand p-8 shadow-raised lg:flex-row lg:items-center lg:gap-12 lg:p-16">
            <div className="flex flex-1 flex-col gap-4">
              <p className="label text-brand-border">For founders and family business promoters</p>
              <h2 id="cta-title" className="text-m-h2 text-white lg:text-h2">
                Some opportunities need more than capital.
              </h2>
              <p className="text-m-body-lg text-brand-border lg:text-body-lg">
                Whether you are raising your next round or planning the next generation of a family business, it starts
                with one conversation.
              </p>
            </div>
            <div className="flex shrink-0 flex-col items-stretch gap-4 sm:items-center">
              <ButtonLink to={INQUIRY_FORM_PATH} variant="inverse" arrow className="min-h-[56px]">
                Start a conversation
              </ButtonLink>
              {CONTACT_EMAIL && (
                <p className="text-center text-body-sm text-brand-border">
                  or write to{' '}
                  <a href={`mailto:${CONTACT_EMAIL}`} className="font-semibold text-white underline-offset-2 hover:underline">
                    {CONTACT_EMAIL}
                  </a>
                </p>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
