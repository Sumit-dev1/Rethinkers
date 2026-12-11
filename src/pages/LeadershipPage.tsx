import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/shared/SectionHeader';
import { Section } from '../components/ui/Section';
import { buttonClasses } from '../components/ui/buttonStyles';
import { INSTITUTIONAL_BOARDS, LEADER_PROFILE, OPERATOR_BENCH } from '../data/leadership';

export function LeadershipPage() {
  return (
    <>
      <PageMeta
        title="Leadership & Institutional Ecosystem"
        description="Executive profile of Jay (Kumar) Jain (CEO, Rethinkers Advisory LLP; Co-Founder, Astute Group with Vijay Jain), institutional boards at TiE Indore, NITI Aayog, AIC-Prestige, PIBM, and Viha Tech."
      />

      <Section compact>
        <SectionHeader
          asH1
          eyebrow="Leadership"
          title="Grounded in operating depth and ecosystem stewardship."
          lead="Led from Central India’s primary startup and industrial hub, combining two decades of entrepreneurial execution with formal governance across national and regional institutions."
        />

        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <article className="card p-7 sm:p-9 lg:col-span-5">
            <p className="label text-accent">Entrepreneur since age 14</p>
            <h2 className="mt-3 text-[32px] leading-tight">{LEADER_PROFILE.name}</h2>
            <p className="mt-2 text-[15px] font-semibold text-fg">{LEADER_PROFILE.title}</p>
            <p className="mt-5 text-[16px] leading-relaxed text-fg-soft">{LEADER_PROFILE.bio}</p>
            <ul className="mt-6 space-y-3 border-t border-line pt-6">
              {LEADER_PROFILE.credentials.map((cred) => (
                <li key={cred} className="flex items-start gap-3 text-[15px] leading-snug text-fg-soft">
                  <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{cred}</span>
                </li>
              ))}
            </ul>
          </article>

          <div className="lg:col-span-7">
            <p className="label text-accent">Institutional boards &amp; ecosystem leadership</p>
            <ul className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {INSTITUTIONAL_BOARDS.map((board) => (
                <li key={board.id} className={board.featured ? 'sm:col-span-2' : ''}>
                  <article
                    className={`card flex h-full flex-col justify-between gap-4 p-6 ${
                      board.featured ? 'border-l-[3px] border-l-accent' : ''
                    }`}
                  >
                    <div>
                      <p className="label text-accent">{board.role}</p>
                      <h3 className="mt-2 text-[21px] leading-snug">{board.organization}</h3>
                      <p className="mt-2 text-[15px] leading-relaxed text-fg-soft">{board.description}</p>
                    </div>
                    {board.sourceUrl && (
                      <a
                        href={board.sourceUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[44px] items-center gap-1.5 self-start border-t border-line pt-3 text-[14px] font-semibold text-accent transition-colors hover:text-fg"
                      >
                        <span>View public listing</span>
                        <ExternalLink className="h-4 w-4" aria-hidden="true" />
                      </a>
                    )}
                  </article>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section background="sand">
        <div className="mb-10 flex flex-col justify-between gap-6 lg:mb-14 lg:flex-row lg:items-end">
          <SectionHeader
            className="mb-0"
            eyebrow="Operator & advisory bench"
            title="Four practitioner archetypes behind every mandate."
            lead="Rethinkers brings together seasoned promoters, tier-2 technical builders, corporate finance professionals, and ecosystem mentors."
          />
          <Link to="/contact#inquiry-form" className={buttonClasses('primary', 'light', 'self-start')}>
            <span>Connect with leadership</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <ol className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {OPERATOR_BENCH.map((item, idx) => (
            <li key={item.title} className="border-t-2 border-fg pt-5">
              <span className="font-serif text-[22px] font-medium text-accent">0{idx + 1}</span>
              <h3 className="mt-2 text-[21px] leading-snug">{item.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-soft">{item.description}</p>
            </li>
          ))}
        </ol>
      </Section>
    </>
  );
}
