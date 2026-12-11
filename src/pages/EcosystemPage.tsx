import { useEffect, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { ConvergenceOrbit } from '../components/shared/ConvergenceOrbit';
import { Eyebrow } from '../components/ui/Eyebrow';
import { Section } from '../components/ui/Section';
import { buttonClasses } from '../components/ui/buttonStyles';
import {
  ALL_CONVERGENCE_NODES,
  ECOSYSTEM_CLUSTERS,
  ECOSYSTEM_TOTALS,
} from '../data/clusters';

export function EcosystemPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCluster = searchParams.get('cluster');
  const [selectedId, setSelectedId] = useState<string>(
    initialCluster && ALL_CONVERGENCE_NODES[initialCluster] ? initialCluster : 'founders'
  );

  useEffect(() => {
    const param = searchParams.get('cluster');
    if (param && ALL_CONVERGENCE_NODES[param]) {
      setSelectedId(param);
    }
  }, [searchParams]);

  const activeNode = ALL_CONVERGENCE_NODES[selectedId] ?? ECOSYSTEM_CLUSTERS[0];

  const handleSelect = (id: string) => {
    setSelectedId(id);
    if (ECOSYSTEM_CLUSTERS.some((c) => c.id === id)) {
      setSearchParams({ cluster: id }, { replace: true });
    }
  };

  return (
    <>
      <PageMeta
        title="The Network — Six Interconnected Clusters"
        description="Explore Rethinkers Advisory LLP’s six ecosystem clusters across 5,200+ core nodes and 6,000+ relationships connecting founders, investors, family offices, operators, corporates, and sector specialists."
      />

      <Section compact>
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <Eyebrow>The network</Eyebrow>
            <h1 className="mt-4 text-balance text-[34px] leading-[1.1] sm:text-[42px] lg:text-[48px]">
              Six interconnected networks.
            </h1>
            <p className="mt-4 text-[17px] leading-[1.7] text-fg-soft">
              Select any of the six clusters, or the two group pillars, to see how Rethinkers aligns
              builders, allocators, and enterprise counterparties.
            </p>
          </div>

          <dl className="shrink-0 rounded-panel border border-line bg-sand px-5 py-4">
            <div>
              <dt className="sr-only">Core cluster nodes</dt>
              <dd className="font-serif text-[22px] font-medium text-fg">
                {ECOSYSTEM_TOTALS.coreClusterNodes} <span className="text-[14px] font-sans text-fg-soft">core cluster nodes</span>
              </dd>
            </div>
            <div className="mt-1">
              <dt className="sr-only">Total network relationships</dt>
              <dd className="text-[14px] font-semibold text-accent">
                {ECOSYSTEM_TOTALS.totalNetworkRelationships} network relationships
              </dd>
            </div>
          </dl>
        </div>

        {/* Selector: wrapping chips below lg, side rail from lg */}
        <div className="mb-6 flex flex-wrap gap-2 lg:hidden" role="group" aria-label="Select a cluster">
          {ECOSYSTEM_CLUSTERS.map((cluster) => {
            const isSelected = cluster.id === selectedId;
            return (
              <button
                key={cluster.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => handleSelect(cluster.id)}
                className={`inline-flex min-h-[44px] items-center rounded-ctl border px-4 text-[14px] font-semibold transition-colors ${
                  isSelected
                    ? 'border-ink bg-ink text-onink'
                    : 'border-line-strong bg-card text-fg-soft hover:bg-sand'
                }`}
              >
                {cluster.label}
              </button>
            );
          })}
        </div>

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <div className="hidden flex-col gap-2 lg:col-span-4 lg:flex" role="group" aria-label="Select a cluster">
            {ECOSYSTEM_CLUSTERS.map((cluster) => {
              const isSelected = cluster.id === selectedId;
              return (
                <button
                  key={cluster.id}
                  type="button"
                  aria-pressed={isSelected}
                  onClick={() => handleSelect(cluster.id)}
                  className={`flex min-h-[64px] w-full items-center justify-between gap-3 rounded-panel border p-4 text-left transition-colors ${
                    isSelected
                      ? 'border-ink bg-ink text-onink'
                      : 'border-line bg-card text-fg hover:border-line-strong hover:bg-sand'
                  }`}
                >
                  <span>
                    <span className="block text-[16px] font-semibold">{cluster.label}</span>
                    <span className={`block text-[13px] ${isSelected ? 'text-onink-mute' : 'text-fg-mute'}`}>
                      {cluster.subLabel}
                    </span>
                  </span>
                  <span className={`text-[14px] font-semibold ${isSelected ? 'text-gold' : 'text-fg-mute'}`}>
                    {cluster.nodeCount?.toLocaleString()}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="space-y-6 lg:col-span-8">
            <article className="card space-y-6 p-6 sm:p-8" aria-live="polite">
              <div className="flex flex-wrap items-start justify-between gap-4 border-b border-line pb-5">
                <div>
                  <p className="label text-accent">{activeNode.badge}</p>
                  <h2 className="mt-2 text-[28px] leading-snug sm:text-[32px]">{activeNode.label}</h2>
                </div>
                <Link to="/contact#inquiry-form" className={buttonClasses('primary', 'light')}>
                  <span>Partner With Us</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>

              <div>
                <p className="label text-accent">Strategic role in the group</p>
                <p className="mt-2 text-[16px] leading-relaxed text-fg-soft">{activeNode.valueProp}</p>
              </div>

              <div>
                <p className="label text-accent">Where we help</p>
                <ul className="mt-3 space-y-3">
                  {activeNode.inflectionPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-3 text-[15px] leading-relaxed text-fg-soft">
                      <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap items-center gap-2 border-t border-line pt-5">
                <span className="label mr-1 text-fg-mute">
                  {activeNode.kind === 'pillar' ? 'Activates' : 'Connected pillars'}
                </span>
                {activeNode.connectedIds.map((cid) => {
                  const node = ALL_CONVERGENCE_NODES[cid];
                  if (!node) return null;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => handleSelect(cid)}
                      className="inline-flex min-h-[44px] items-center rounded-ctl border border-line-strong bg-card px-3.5 text-[14px] font-medium text-fg-soft transition-colors hover:bg-sand hover:text-fg"
                    >
                      {node.label}
                    </button>
                  );
                })}
              </div>
            </article>

            {/* Diagram only where it can be rendered at a readable size. */}
            <div className="hidden xl:block">
              <ConvergenceOrbit selectedId={selectedId} onSelectNode={handleSelect} />
            </div>
          </div>
        </div>
      </Section>
    </>
  );
}
