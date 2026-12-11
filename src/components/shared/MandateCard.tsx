import { ArrowUpRight } from 'lucide-react';
import { Badge, type BadgeTone } from '../ui/Badge';
import type { Engagement, EngagementType, FeaturedCase } from '../../data/engagements';

const ENGAGEMENT_TONE: Record<EngagementType, BadgeTone> = {
  'Group venture': 'brand',
  Enterprise: 'brand',
  Fundraising: 'saffron',
  'M&A': 'mint',
  Consulting: 'neutral',
};

function SiteLink({ url, name }: { url: string; name: string }) {
  return (
    <a
      href={url}
      target="_blank"
      rel="noopener noreferrer"
      className="inline-flex items-center gap-1 self-start text-label-sm font-semibold text-brand underline-offset-2 hover:underline"
    >
      Visit {name}
      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
      <span className="sr-only">(opens in a new tab)</span>
    </a>
  );
}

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
    <article
      className={`flex flex-col gap-4 rounded-lg bg-canvas p-6 ${
        item.featured ? 'border-[1.5px] border-brand shadow-raised' : 'border border-line'
      } ${className}`}
    >
      <div className="flex flex-wrap gap-2">
        {item.featured && <Badge tone="brand">Featured</Badge>}
        <Badge tone={ENGAGEMENT_TONE[item.engagement]} className="!whitespace-normal">
          {item.label ?? item.engagement}
        </Badge>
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
      {item.url && <SiteLink url={item.url} name={item.name} />}
    </article>
  );
}

/** Figma Component/CaseCard/Featured — featured engagement card with an Outcome panel. */
export function FeaturedCaseCard({ item }: { item: FeaturedCase }) {
  return (
    <article className="flex flex-col gap-6 rounded-xl border border-line bg-canvas p-6 shadow-card lg:p-8">
      <div className="flex flex-wrap gap-2">
        <Badge tone="brand">{item.sectorBadge}</Badge>
        <Badge tone="neutral" className="!whitespace-normal">{item.periodBadge}</Badge>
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
      {item.url && <SiteLink url={item.url} name={item.name} />}
    </article>
  );
}
