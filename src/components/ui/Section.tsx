import type { ReactNode } from 'react';

export type SectionBackground = 'paper' | 'sand' | 'ink';

interface SectionProps {
  children: ReactNode;
  background?: SectionBackground;
  id?: string;
  className?: string;
  /** Tighter vertical padding for page headers. */
  compact?: boolean;
  'aria-labelledby'?: string;
}

const BG: Record<SectionBackground, string> = {
  paper: 'bg-canvas',
  sand: 'bg-subtle',
  ink: 'bg-ink on-ink text-onink-soft',
};

export function Section({
  children,
  background = 'paper',
  id,
  className = '',
  compact = false,
  ...rest
}: SectionProps) {
  const padding =
    background === 'ink'
      ? 'py-20 lg:py-28'
      : compact
        ? 'pt-14 pb-10 lg:pt-20 lg:pb-14'
        : 'py-16 lg:py-24';

  return (
    <section id={id} className={`${BG[background]} ${padding} scroll-mt-20 ${className}`} {...rest}>
      <div className="container-x">{children}</div>
    </section>
  );
}
