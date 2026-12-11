import { useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Copy, ExternalLink } from 'lucide-react';
import { PageMeta } from '../components/layout/PageMeta';
import { SectionHeader } from '../components/shared/SectionHeader';
import { Section } from '../components/ui/Section';
import { buttonClasses, textLinkClasses } from '../components/ui/buttonStyles';
import { EDITORIAL_ESSAYS, EditorialEssay, VERIFIED_PRESS_LINKS } from '../data/insights';
import { SITE_CONFIG } from '../data/siteConfig';

const ESSAY_FILTERS: ('All' | EditorialEssay['category'])[] = [
  'All',
  'Venture Building',
  'Anekantfication',
  'Family Business & Capital',
];

function EssayDetailView({ essay }: { essay: EditorialEssay }) {
  const related = EDITORIAL_ESSAYS.filter((e) => e.slug !== essay.slug);

  return (
    <>
      <PageMeta title={essay.title} description={essay.excerpt} />

      <article className="bg-paper pb-16 pt-12 lg:pb-24 lg:pt-16">
        <div className="mx-auto max-w-3xl space-y-8 px-5 sm:px-8">
          <Link to="/insights" className={textLinkClasses('light')}>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>All insights</span>
          </Link>

          <header className="space-y-5 border-b border-line pb-8">
            <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 text-accent">
              <span>{essay.category}</span>
              <span className="text-fg-mute">{essay.dateLabel}</span>
              <span className="text-fg-mute">{essay.readTime}</span>
            </p>
            <h1 className="text-balance text-[34px] leading-[1.12] sm:text-[42px]">{essay.title}</h1>
            <p className="border-l-[3px] border-accent pl-5 text-[19px] leading-relaxed text-fg-soft">
              {essay.excerpt}
            </p>
          </header>

          <div className="rounded-panel border border-line bg-sand p-6">
            <p className="label text-accent">Key takeaways</p>
            <ul className="mt-3 space-y-3">
              {essay.keyTakeaways.map((pt) => (
                <li key={pt} className="flex items-start gap-3 text-[15px] leading-relaxed text-fg-soft">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{pt}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-10">
            {essay.sections.map((section) => (
              <section key={section.heading} className="space-y-4">
                <h2 className="text-[26px] leading-snug">{section.heading}</h2>
                {section.paragraphs.map((para) => (
                  <p key={para} className="text-[17px] leading-[1.8] text-fg-soft">
                    {para}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="flex flex-col justify-between gap-4 border-t border-line pt-8 sm:flex-row sm:items-center">
            <span className="text-[14px] text-fg-mute">
              {SITE_CONFIG.brandName} &middot; {SITE_CONFIG.headquarters}
            </span>
            <Link to="/contact#inquiry-form" className={buttonClasses('primary', 'light')}>
              <span>Discuss this perspective</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="container-x mt-16 max-w-5xl border-t border-line pt-12">
          <h2 className="mb-6 text-[26px]">Continue reading</h2>
          <ul className="grid grid-cols-1 gap-5 md:grid-cols-2">
            {related.map((item) => (
              <li key={item.slug} className="flex">
                <Link
                  to={`/insights/${item.slug}`}
                  className="card card-interactive flex w-full flex-col justify-between gap-4 p-6"
                >
                  <span className="block space-y-2">
                    <span className="label block text-accent">
                      {item.category} · {item.readTime}
                    </span>
                    <span className="block font-serif text-[21px] font-medium leading-snug text-fg">
                      {item.title}
                    </span>
                    <span className="block text-[15px] leading-relaxed text-fg-soft">{item.excerpt}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-accent">
                    Read essay <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </article>
    </>
  );
}

export function InsightsPage() {
  const { slug } = useParams<{ slug?: string }>();
  const [selectedCategory, setSelectedCategory] = useState<'All' | EditorialEssay['category']>('All');
  const [copiedBoilerplate, setCopiedBoilerplate] = useState(false);

  if (slug) {
    const matchedEssay = EDITORIAL_ESSAYS.find((item) => item.slug === slug);
    if (matchedEssay) {
      return <EssayDetailView essay={matchedEssay} />;
    }
  }

  const filteredEssays =
    selectedCategory === 'All'
      ? EDITORIAL_ESSAYS
      : EDITORIAL_ESSAYS.filter((item) => item.category === selectedCategory);

  const handleCopyBoilerplate = () => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(SITE_CONFIG.boilerplate).then(() => {
        setCopiedBoilerplate(true);
        setTimeout(() => setCopiedBoilerplate(false), 2400);
      });
    }
  };

  return (
    <>
      <PageMeta
        title="Insights, Essays & Press Kit"
        description="Read Rethinkers Advisory LLP essays on venture building, Anekantfication, and family business transitions alongside press coverage and official brand boilerplate."
      />

      <Section compact>
        <SectionHeader
          asH1
          eyebrow="Insights"
          title="Notes on venture building, Anekantfication and capital stewardship."
          lead="Perspectives shaped by two decades of operating in Central India, building across tier-2 engineering ecosystems, and advising promoter families."
          className="mb-8 lg:mb-10"
        />

        <div className="mb-8 flex flex-wrap gap-2 border-b border-line pb-6" role="group" aria-label="Filter essays">
          {ESSAY_FILTERS.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                aria-pressed={isSelected}
                onClick={() => setSelectedCategory(cat)}
                className={`inline-flex min-h-[44px] items-center rounded-ctl border px-4 text-[14px] font-semibold transition-colors ${
                  isSelected
                    ? 'border-ink bg-ink text-onink'
                    : 'border-line-strong bg-card text-fg-soft hover:bg-sand'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <ul className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {filteredEssays.map((essay) => (
            <li key={essay.slug} className="flex">
              <article className="card card-interactive flex w-full flex-col justify-between gap-6 p-7">
                <div className="space-y-3">
                  <p className="label flex flex-wrap items-center justify-between gap-2">
                    <span className="text-accent">{essay.category}</span>
                    <span className="text-fg-mute">{essay.readTime}</span>
                  </p>
                  <h2 className="text-[23px] leading-snug">{essay.title}</h2>
                  <p className="text-[15px] leading-relaxed text-fg-soft">{essay.excerpt}</p>
                </div>
                <div className="border-t border-line pt-3">
                  <Link to={`/insights/${essay.slug}`} className={textLinkClasses('light')}>
                    <span>Read full essay</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            </li>
          ))}
        </ul>
      </Section>

      {/* Press */}
      <Section background="sand" id="press">
        <SectionHeader
          eyebrow="Press & media kit"
          title="Public profiles, press citations and brand resources."
          lead="Third-party press articles, ecosystem listings, and governing-board references."
        />

        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-7">
            {VERIFIED_PRESS_LINKS.map((item) => (
              <li key={item.id} className="flex">
                <a
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="card card-interactive group flex w-full flex-col justify-between gap-4 p-5"
                >
                  <span className="block space-y-2">
                    <span className="label flex items-center justify-between gap-2">
                      <span className="text-accent">{item.publication}</span>
                    </span>
                    <span className="block text-[12px] font-medium text-fg-mute">{item.category}</span>
                    <span className="block font-serif text-[19px] font-medium leading-snug text-fg">
                      {item.title}
                    </span>
                    <span className="block text-[14px] leading-relaxed text-fg-soft">{item.description}</span>
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-fg">
                    <span>Open article</span>
                    <ExternalLink className="h-4 w-4 text-accent" aria-hidden="true" />
                  </span>
                </a>
              </li>
            ))}
          </ul>

          <aside className="card space-y-5 p-7 lg:col-span-5">
            <div className="flex items-center justify-between gap-3">
              <p className="label text-accent">Boilerplate</p>
              <button
                type="button"
                onClick={handleCopyBoilerplate}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-ctl border border-line-strong px-4 text-[14px] font-semibold text-fg transition-colors hover:bg-sand"
              >
                {copiedBoilerplate ? (
                  <>
                    <Check className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 text-accent" aria-hidden="true" />
                    <span>Copy text</span>
                  </>
                )}
              </button>
            </div>
            <p className="rounded-panel border border-line bg-sand p-4 text-[14px] leading-relaxed text-fg-soft">
              {SITE_CONFIG.boilerplate}
            </p>
            <div className="border-t border-line pt-5">
              <p className="mb-3 text-[15px] text-fg-soft">For media and speaking inquiries, reach the executive desk.</p>
              <Link to="/contact#inquiry-form" className={buttonClasses('primary', 'light', 'w-full')}>
                <span>Send a media inquiry</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
