import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { PageMeta } from '../components/layout/PageMeta';
import { MandateCard } from '../components/shared/MandateCard';
import { SectionHeader, SubHead } from '../components/shared/SectionHeader';
import { Badge } from '../components/ui/Badge';
import { FilterTab } from '../components/ui/FilterTab';
import {
  ALL_ENGAGEMENTS,
  GROUP_VENTURES,
  INVESTOR_NETWORK,
  MANDATES,
  type Engagement,
  type EngagementCategory,
} from '../data/engagements';

type FilterKey = 'all' | EngagementCategory;

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'group', label: 'Group Ventures' },
  { key: 'fundraising', label: 'Fundraising' },
  { key: 'ma', label: 'M&A' },
  { key: 'enterprise', label: 'Enterprise' },
];

const matches = (item: Engagement, key: FilterKey) => key === 'all' || item.categories.includes(key);
const count = (key: FilterKey) => ALL_ENGAGEMENTS.filter((e) => matches(e, key)).length;

function Grid({ items }: { items: Engagement[] }) {
  return (
    <ul className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
      {items.map((item) => (
        <li key={item.name} className="flex">
          <MandateCard item={item} className="w-full" />
        </li>
      ))}
    </ul>
  );
}

/** Figma Screen/AllMandates — every engagement with category filter tabs. */
export function MandatesPage() {
  // Keep the filter in the URL (?filter=ma) so it survives reloads and can be shared.
  const [params, setParams] = useSearchParams();
  const raw = params.get('filter') as FilterKey | null;
  const active: FilterKey = FILTERS.some((f) => f.key === raw) ? (raw as FilterKey) : 'all';

  const setActive = (key: FilterKey) => {
    const next = new URLSearchParams(params);
    if (key === 'all') next.delete('filter');
    else next.set('filter', key);
    setParams(next, { replace: true });
  };

  const groups = useMemo(() => GROUP_VENTURES.filter((e) => matches(e, active)), [active]);
  const mandates = useMemo(() => MANDATES.filter((e) => matches(e, active)), [active]);
  const shown = groups.length + mandates.length;

  return (
    <>
      <PageMeta
        title="All Mandates & Ventures"
        description="Every engagement from the Rethinkers track record: ventures built by the group, and fundraising, M&A, consulting and enterprise mandates for founders and family businesses."
      />

      <section className="bg-canvas pt-14 lg:pt-20" aria-labelledby="mandates-title">
        <div className="container-x">
          <SectionHeader
            asH1
            size="h2"
            id="mandates-title"
            className="mb-8"
            eyebrow="Track record"
            title="All mandates & ventures"
            lead="Every engagement from our track record: ventures built by the group, and the fundraising, M&A, consulting and enterprise mandates we have taken on for founders and family businesses."
          />

          <div className="flex flex-col gap-4 border-b border-line pb-6 lg:flex-row lg:items-center lg:justify-between">
            <div
              role="group"
              aria-label="Filter engagements by category"
              className="no-scrollbar -mx-5 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0"
            >
              {FILTERS.map((f) => (
                <FilterTab
                  key={f.key}
                  label={f.label}
                  count={count(f.key)}
                  active={active === f.key}
                  onClick={() => setActive(f.key)}
                  controls="engagement-results"
                />
              ))}
            </div>
            <p className="text-body-sm text-muted" aria-live="polite">
              Showing {shown} {shown === 1 ? 'engagement' : 'engagements'}
            </p>
          </div>
        </div>
      </section>

      <section id="engagement-results" className="bg-canvas pb-16 pt-10 lg:pb-24" aria-label="Engagements">
        <div className="container-x flex flex-col gap-10">
          {groups.length > 0 && (
            <div className="flex flex-col gap-8">
              <SubHead title="Group ventures" note="Built in-house by the Astute Group, Rethinkers and Niraga" />
              <Grid items={groups} />
            </div>
          )}

          {mandates.length > 0 && (
            <div className="flex flex-col gap-8">
              <SubHead title="Founder & enterprise mandates" note={`${mandates.length} engagements from our records`} />
              <Grid items={mandates} />
            </div>
          )}

          <div className="flex flex-col gap-8 pt-4">
            <SubHead title="Investor & fund network" note="Funds and platforms we work alongside" />
            <ul className="flex flex-wrap gap-3" aria-label="Investor and fund network">
              {INVESTOR_NETWORK.map((name) => (
                <li key={name}>
                  <Badge tone="neutral" dot={false} className="!whitespace-normal">
                    {name}
                  </Badge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
