import { Badge, type BadgeTone } from '../ui/Badge';
import type { Engagement, EngagementType, FeaturedCase } from '../../data/engagements';

const ENGAGEMENT_TONE: Record<EngagementType, BadgeTone> = {
  'Group venture': 'brand',
  Enterprise: 'brand',
  Fundraising: 'saffron',
  'M&A': 'mint',
  Consulting: 'neutral',
};

function RoleBlock({ role, large = false }: { role: string; large?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <p className="label text-muted">Our role</p>
      <p className={`${large ? 'text-[16px] leading-[26px]' : 'text-label-sm'} font-semibold text-heading`}>{role}</p>
    </div>
  );
}

/** Figma Component/CaseCard/Mandate. */
export function MandateCard({ item, className = '' }: { item: Engagement; className?: string }) {
  return (
    <article className={`flex flex-col gap-4 rounded-lg border border-line bg-canvas p-6 ${className}`}>
      <div className="flex flex-wrap gap-2">
        <Badge tone={ENGAGEMENT_TONE[item.engagement]}>{item.engagement}</Badge>
        <Badge tone="neutral" dot={false}>
          {item.sector}
        </Badge>
      </div>
      <div className="flex flex-col gap-1">
        <h4 className="text-h4 text-heading">{item.name}</h4>
        <p className="text-body-sm text-body">{item.summary}</p>
      </div>
      <div className="h-px bg-line" aria-hidden="true" />
      <RoleBlock role={item.role} />
    </article>
  );
}

/** Figma Component/CaseCard/Featured — group track record card with an Outcome panel. */
export function FeaturedCaseCard({ item }: { item: FeaturedCase }) {
  return (
    <article className="flex flex-col gap-6 rounded-xl border border-line bg-canvas p-6 shadow-card lg:p-8">
      <div className="flex flex-wrap gap-2">
        <Badge tone="brand">{item.sectorBadge}</Badge>
        <Badge tone="neutral">{item.periodBadge}</Badge>
      </div>
      <div className="flex flex-col gap-2">
        <h4 className="text-m-h3 text-heading lg:text-h3">{item.name}</h4>
        <p className="text-body text-body">{item.summary}</p>
      </div>
      <div className="flex flex-col gap-1 rounded-lg bg-subtle p-5">
        <p className="label text-muted">Outcome</p>
        <p className="text-m-metric text-brand lg:text-metric">{item.outcomeValue}</p>
        <p className="text-body-sm text-body">{item.outcomeCaption}</p>
      </div>
      <div className="h-px bg-line" aria-hidden="true" />
      <RoleBlock role={item.role} large />
    </article>
  );
}
