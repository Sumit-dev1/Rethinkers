import { Eyebrow } from '../ui/Eyebrow';
import type { Tone } from '../ui/buttonStyles';

interface SectionHeaderProps {
  eyebrow: string;
  title: string;
  lead?: string;
  asH1?: boolean;
  tone?: Tone;
  className?: string;
  id?: string;
  /** Visual size; defaults to H1 when asH1, otherwise H2. */
  size?: 'h1' | 'h2';
}

/** Figma Component/SectionHeader — eyebrow, H2 and Body/Large description. "\n" in title = line break on desktop. */
export function SectionHeader({
  eyebrow,
  title,
  lead,
  asH1 = false,
  tone = 'light',
  className = 'mb-10 lg:mb-12',
  id,
  size,
}: SectionHeaderProps) {
  const visual = size ?? (asH1 ? 'h1' : 'h2');
  const HeadingTag = asH1 ? 'h1' : 'h2';
  const headingColour = tone === 'dark' ? 'text-onink' : 'text-heading';
  const leadColour = tone === 'dark' ? 'text-onink-soft' : 'text-body';

  return (
    <div className={`max-w-[720px] ${className}`}>
      <Eyebrow tone={tone}>{eyebrow}</Eyebrow>
      <HeadingTag
        id={id}
        className={`mt-4 text-balance lg:whitespace-pre-line ${headingColour} ${
          visual === 'h1' ? 'text-m-display lg:text-h1' : 'text-m-h2 lg:text-h2'
        }`}
      >
        {title}
      </HeadingTag>
      {lead && <p className={`mt-4 text-m-body-lg lg:text-body-lg ${leadColour}`}>{lead}</p>}
    </div>
  );
}

/** "Group track record ———— Ventures built in-house" sub-heading row. */
export function SubHead({ title, note, id }: { title: string; note?: string; id?: string }) {
  return (
    <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:gap-4">
      <h3 id={id} className="shrink-0 text-h4 text-heading">
        {title}
      </h3>
      <span className="hidden h-px flex-1 bg-line sm:block" aria-hidden="true" />
      {note && <p className="text-body-sm text-muted sm:shrink-0">{note}</p>}
    </div>
  );
}
