import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/shared/SectionHeader';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Section } from '../components/ui/Section';
import { buttonClasses } from '../components/ui/buttonStyles';
import { GROUP_PILLARS, THREE_PS } from '../data/pillars';
import { SITE_CONFIG } from '../data/siteConfig';

const OPERATING_PRINCIPLES = [
  {
    num: '01',
    title: 'Think Rationally',
    description:
      'Every fundraise, fund structure, and family-office allocation starts from first-principles unit economics, capital structure, and verifiable market realities.',
  },
  {
    num: '02',
    title: 'Rethink Laterally',
    description:
      'Borrow proven patterns across industries and capital markets—so a founder’s round, a Fund of Funds, or a family office is structured on what already works.',
  },
  {
    num: '03',
    title: 'Decide with Anekantfication',
    description:
      'Examine high-stakes challenges simultaneously through the eyes of founders, family stewards, customers, operators, and capital allocators before committing.',
  },
  {
    num: '04',
    title: 'Connect the Right Capital',
    description:
      'Bring founders, fund managers, and family business houses together with the VCs, angel networks, and institutional investors that fit their stage.',
  },
];

const EXPLORE = [
  { label: 'Ventures', to: '/ventures', desc: 'Entities and brands across two decades.' },
  { label: 'Ecosystem', to: '/ecosystem', desc: 'Six networks the group connects.' },
  { label: 'Leadership', to: '/leadership', desc: 'Leadership profile and institutional roles.' },
  { label: 'Insights', to: '/insights', desc: 'Essays, press and media kit.' },
];

export function FirmPage() {
  return (
    <>
      <PageMeta
        title="Firm, Philosophy & Three Group Pillars"
        description="Learn about Rethinkers Advisory LLP, a consulting and capital advisory firm promoted by the Astute Group, the Anekantfication decision framework, and The 3Ps."
      />

      <Section compact>
        <SectionHeader
          asH1
          eyebrow="About the firm · Indore"
          title="Built to solve problems that need more than advice."
          lead="Rethinkers Advisory LLP is an Indore-based consulting and capital advisory firm for startup fundraising, Fund of Funds (FoF) setup, and family office setup, promoted by the Astute Group and led by CEO Jay (Kumar) Jain."
        />

        <ol className="grid grid-cols-1 gap-x-12 gap-y-0 border-t border-line md:grid-cols-2">
          {OPERATING_PRINCIPLES.map((item) => (
            <li key={item.num} className="border-b border-line py-7">
              <p className="label text-accent">Principle {item.num}</p>
              <h2 className="mt-2 text-[24px] leading-snug">{item.title}</h2>
              <p className="mt-2 text-[16px] leading-relaxed text-fg-soft">{item.description}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Philosophy */}
      <Section background="ink" id="philosophy">
        <Eyebrow tone="dark">Guiding philosophy · Anekantfication</Eyebrow>
        <blockquote
          lang="hi"
          className="mt-6 max-w-4xl font-devanagari text-[30px] font-semibold leading-[1.35] text-gold sm:text-[40px] lg:text-[48px]"
        >
          {SITE_CONFIG.sutraDevanagari}
        </blockquote>
        <p className="mt-4 max-w-2xl text-[15px] leading-relaxed text-onink-mute">
          {SITE_CONFIG.sutraTranslation}
        </p>
        <p className="mt-8 max-w-2xl font-serif text-[24px] font-medium leading-snug text-onink sm:text-[30px]">
          &ldquo;{SITE_CONFIG.tagline}&rdquo;
        </p>
        <p className="mt-6 max-w-3xl text-[16px] leading-relaxed text-onink-soft">
          Rethinkers&rsquo; advisory approach is rooted in Jay Jain&rsquo;s lateral-thinking decision
          framework&mdash;evaluating every challenge from multiple vantage points so technical
          reality, capital discipline, and family stewardship stay aligned.
        </p>

        <div className="mt-14">
          <p className="label text-gold">The 3Ps framework</p>
          <p className="mt-2 max-w-2xl text-[17px] leading-relaxed text-onink-soft">
            True durability holds across business economics, multi-generational family
            responsibility, and personal clarity.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {THREE_PS.map((item) => (
              <div key={item.num} className="border-t border-ink-line pt-6">
                <p className="label text-gold">
                  {item.num} · {item.tag}
                </p>
                <h3 className="mt-3 text-[24px] leading-snug text-onink">{item.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-onink-soft">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </Section>

      {/* Pillars */}
      <Section background="sand" id="pillars">
        <SectionHeader
          eyebrow="Group structure"
          title="Astute Group & Rethinkers Advisory LLP"
          lead="Promoted by the Astute Group and operating across Central India, Mumbai, and the UAE so founders, fund managers, and family promoters move seamlessly from advice to capital execution."
        />

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-8">
          {GROUP_PILLARS.map((pillar) => (
            <article
              key={pillar.id}
              id={`pillar-${pillar.id}`}
              className="flex scroll-mt-28 flex-col border-t-2 border-fg pt-6"
            >
              <p className="label text-fg-mute">
                {pillar.numeral} · {pillar.statusLabel}
              </p>
              <h3 className="mt-3 text-[26px] leading-snug">{pillar.name}</h3>
              <p className="label mt-1 text-accent">{pillar.subtitle}</p>
              <p className="mt-4 text-[16px] leading-relaxed text-fg-soft">{pillar.description}</p>
              <ul className="mt-5 space-y-3 border-t border-line pt-5">
                {pillar.highlights.map((hl) => (
                  <li key={hl} className="flex items-start gap-3 text-[15px] leading-snug text-fg-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-[14px] text-fg-mute">{pillar.footprint}</p>
            </article>
          ))}
        </div>
      </Section>

      {/* Explore further */}
      <Section>
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeader className="mb-0" eyebrow="Explore further" title="More about the group." />
          <Link to="/contact#inquiry-form" className={buttonClasses('primary', 'light', 'self-start')}>
            <span>Partner With Us</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
        <ul className="mt-10 grid grid-cols-1 gap-x-10 border-t border-line sm:grid-cols-2 lg:grid-cols-4">
          {EXPLORE.map((item) => (
            <li key={item.to} className="border-b border-line">
              <Link to={item.to} className="group flex min-h-[88px] items-start justify-between gap-3 py-5">
                <span>
                  <span className="block font-serif text-[22px] font-medium leading-snug text-fg">
                    {item.label}
                  </span>
                  <span className="mt-0.5 block text-[14px] leading-snug text-fg-mute">{item.desc}</span>
                </span>
                <ArrowRight
                  className="mt-2 h-4 w-4 shrink-0 text-accent transition-transform group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </li>
          ))}
        </ul>
      </Section>
    </>
  );
}
