import { Link } from 'react-router-dom';
import { ArrowUpRight, Check } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/shared/SectionHeader';
import { Section } from '../components/ui/Section';
import { textLinkClasses } from '../components/ui/buttonStyles';
import { BUILDER_MANDATES, FAMILY_OFFICE_MANDATES, FOF_MANDATES } from '../data/mandates';
import { ENGAGEMENT_STAGES, PLAYBOOK_ITEMS } from '../data/pillars';

export function AdvisoryPage() {
  return (
    <>
      <PageMeta
        title="Advisory Playbook & Engagement Process"
        description="Explore Rethinkers Advisory LLP’s playbook across startup fundraising, Fund of Funds (FoF) setup, family office setup and advisory, and Crystal IT Park (SRIJAN) incubation."
      />

      <Section compact>
        <SectionHeader
          asH1
          eyebrow="Advisory playbook"
          title="Startup fundraising, Fund of Funds and family office advisory."
          lead="Rethinkers works with startup founders, fund managers, and family business houses—turning complex capital mandates into structured execution."
          className="mb-0"
        />
      </Section>

      {/* Playbook */}
      <section className="bg-paper pb-16 lg:pb-24">
        <div className="container-x">
          <ol className="divide-y divide-line border-y border-line">
            {PLAYBOOK_ITEMS.map((item) => (
              <li key={item.num} className="grid grid-cols-1 gap-5 py-9 lg:grid-cols-12 lg:gap-10">
                <div className="lg:col-span-5">
                  <span className="font-serif text-[32px] font-medium leading-none text-accent">
                    {item.num}
                  </span>
                  <h2 className="mt-3 text-[26px] leading-snug">{item.title}</h2>
                  <p className="label mt-3 text-fg-mute">{item.scopeTag}</p>
                </div>
                <div className="lg:col-span-7">
                  <p className="text-[17px] leading-relaxed text-fg-soft">{item.summary}</p>
                  <ul className="mt-5 space-y-3">
                    {item.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3 text-[15px] leading-snug text-fg-soft">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Process */}
      <Section background="sand">
        <SectionHeader
          eyebrow="Four-stage engagement"
          title="Understand. Map. Connect. Execute."
          lead="A disciplined operating rhythm that moves leadership teams from candid problem framing to aligned execution."
        />
        <ol className="grid grid-cols-1 gap-0 lg:grid-cols-4 lg:gap-8">
          {ENGAGEMENT_STAGES.map((stage) => (
            <li
              key={stage.num}
              className="relative border-l-2 border-line-strong pb-9 pl-6 last:pb-0 lg:border-l-0 lg:border-t-2 lg:pb-0 lg:pl-0 lg:pt-6"
            >
              <span
                className="absolute -left-[7px] top-1.5 h-3 w-3 rounded-full bg-accent lg:-top-[7px] lg:left-0"
                aria-hidden="true"
              />
              <p className="label text-fg-mute">Stage {stage.num}</p>
              <h3 className="mt-1 text-[26px] leading-snug">{stage.title}</h3>
              <p className="mt-2 text-[15px] leading-relaxed text-fg-soft">{stage.description}</p>
              <p className="label mt-4 text-accent">{stage.deliverable}</p>
            </li>
          ))}
        </ol>
      </Section>

      {/* Tracks */}
      <Section>
        <SectionHeader
          eyebrow="Engagement tracks"
          title="Tailored for founders, fund managers and family houses."
        />
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
          {[
            {
              tag: 'For founders & growth ventures',
              title: 'Startup fundraising & investor readiness',
              items: BUILDER_MANDATES,
              to: '/contact?role=Founder&track=fundraising#inquiry-form',
              cta: 'Discuss a founder mandate',
            },
            {
              tag: 'For fund managers & LPs',
              title: 'Fund of Funds setup & LP/GP strategy',
              items: FOF_MANDATES,
              to: '/contact?role=Investor%20%2F%20Family%20Office&track=fof#inquiry-form',
              cta: 'Discuss a fund mandate',
            },
            {
              tag: 'For family businesses & capital allocators',
              title: 'Family office setup, allocation & succession',
              items: FAMILY_OFFICE_MANDATES,
              to: '/contact?role=Family%20Business%20%2F%20Promoter&track=family#inquiry-form',
              cta: 'Discuss a family business mandate',
            },
          ].map((track) => (
            <article key={track.tag} className="card flex flex-col p-7 sm:p-9">
              <p className="label text-accent">{track.tag}</p>
              <h3 className="mt-3 text-[26px] leading-snug sm:text-[28px]">{track.title}</h3>
              <ul className="mb-8 mt-6 space-y-3">
                {track.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] leading-snug text-fg-soft">
                    <Check className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <div className="mt-auto border-t border-line pt-5">
                <Link to={track.to} className={textLinkClasses('light')}>
                  <span>{track.cta}</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
