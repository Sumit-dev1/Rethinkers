import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/shared/SectionHeader';
import { VentureDrawer } from '../components/shared/VentureDrawer';
import { Section } from '../components/ui/Section';
import { textLinkClasses } from '../components/ui/buttonStyles';
import {
  NDA_MANDATE_ARCHETYPES,
  VENTURE_FILTER_TABS,
  VERIFIED_VENTURES,
  VentureCategory,
  VerifiedVenture,
} from '../data/ventures';

export function VenturesPage() {
  const [activeTab, setActiveTab] = useState<'All' | VentureCategory>('All');
  const [selectedVenture, setSelectedVenture] = useState<VerifiedVenture | null>(null);

  const filtered =
    activeTab === 'All'
      ? VERIFIED_VENTURES
      : VERIFIED_VENTURES.filter((item) => item.categories.includes(activeTab));

  return (
    <>
      <PageMeta
        title="Ventures & Track Record"
        description="Explore the entities and brands built and advised across Astute Group, Rethinkers Advisory LLP, and Niraga Capital, plus confidential mandate archetypes."
      />

      <Section compact>
        <SectionHeader
          asH1
          eyebrow="Track record"
          title="Ventures and entities across 20+ years."
          lead="Public bios credit Jay Jain with launching 14 companies and ventures across the Astute Group, Rethinkers Advisory LLP, and Niraga Capital banners. Select any entry for its background and public sources."
          className="mb-8 lg:mb-10"
        />

        <div
          className="mb-8 flex flex-wrap gap-2 border-b border-line pb-6"
          role="group"
          aria-label="Filter ventures"
        >
          {VENTURE_FILTER_TABS.map((tab) => {
            const isSelected = activeTab === tab;
            const label = tab === 'All' ? `All (${VERIFIED_VENTURES.length})` : tab;
            return (
              <button
                key={tab}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setActiveTab(tab)}
                className={`inline-flex min-h-[44px] items-center rounded-ctl border px-4 text-[14px] font-semibold transition-colors ${
                  isSelected
                    ? 'border-ink bg-ink text-onink'
                    : 'border-line-strong bg-card text-fg-soft hover:bg-sand'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((venture) => (
            <li key={venture.id} className="flex">
              <button
                type="button"
                onClick={() => setSelectedVenture(venture)}
                aria-haspopup="dialog"
                className="card card-interactive flex w-full cursor-pointer flex-col justify-between gap-5 p-6 text-left"
              >
                <span className="block space-y-3">
                  <span className="flex flex-wrap items-center justify-between gap-2">
                    <span className={venture.isActive ? 'tag tag-accent' : 'tag'}>
                      {venture.statusLabel}
                    </span>
                    <span className="text-[13px] text-fg-mute">{venture.timeline}</span>
                  </span>
                  <span className="block">
                    <span className="label block text-accent">{venture.sector}</span>
                    <span className="mt-1.5 block font-serif text-[21px] font-medium leading-snug text-fg">
                      {venture.name}
                    </span>
                  </span>
                  <span className="block text-[15px] leading-relaxed text-fg-soft">{venture.summary}</span>
                </span>

                <span className="flex items-center justify-between gap-2 border-t border-line pt-4 text-[14px]">
                  <span className="text-fg-mute">{venture.sourceName}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-fg">
                    Details <ArrowUpRight className="h-4 w-4 text-accent" aria-hidden="true" />
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>

        <p className="mt-8 max-w-3xl border-l-2 border-accent pl-5 text-[15px] leading-relaxed text-fg-soft">
          Additional ventures, incubated startups, family-office engagements, SPV terms and financial
          statements are private and shared only under NDA during direct principal review.
        </p>
      </Section>

      <Section background="sand">
        <SectionHeader
          eyebrow="Confidential engagements"
          title="Representative advisory and capital mandates."
          lead="Client identities and family-office deal structures remain strictly confidential; these four archetypes illustrate how the group pillars collaborate."
        />

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {NDA_MANDATE_ARCHETYPES.map((mandate) => (
            <article key={mandate.id} className="card flex flex-col justify-between gap-5 p-7">
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="tag">
                    <Lock className="h-3 w-3 text-accent" aria-hidden="true" />
                    Confidential
                  </span>
                  <span className="text-[13px] font-semibold text-accent">{mandate.sector}</span>
                </div>
                <h3 className="text-[23px] leading-snug">{mandate.title}</h3>
                <p className="text-[15px] leading-relaxed text-fg-soft">{mandate.inflectionPoint}</p>
                <ul className="flex flex-wrap gap-1.5 pt-1">
                  {mandate.clustersInvolved.map((cluster) => (
                    <li key={cluster} className="tag">
                      {cluster}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-line pt-4">
                <span className="text-[13px] text-fg-mute">{mandate.pillarFocus}</span>
                <Link to="/contact#inquiry-form" className={textLinkClasses('light')}>
                  <span>Request a private briefing</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>

      <VentureDrawer venture={selectedVenture} onClose={() => setSelectedVenture(null)} />
    </>
  );
}
