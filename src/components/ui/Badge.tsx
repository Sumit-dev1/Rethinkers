import type { ReactNode } from 'react';

export type BadgeTone = 'brand' | 'saffron' | 'mint' | 'neutral';

const TONES: Record<BadgeTone, { box: string; dot: string }> = {
  brand: { box: 'bg-brand-subtle text-brand', dot: 'bg-brand' },
  // Accents always carry dark text (never white on Saffron/Mint).
  saffron: { box: 'bg-saffron-subtle text-heading', dot: 'bg-saffron' },
  mint: { box: 'bg-mint-subtle text-heading', dot: 'bg-mint' },
  neutral: { box: 'border border-line bg-subtle text-body', dot: 'bg-muted' },
};

interface BadgeProps {
  tone?: BadgeTone;
  dot?: boolean;
  className?: string;
  children: ReactNode;
}

/** Figma Component/Badge — pill label with optional status dot. */
export function Badge({ tone = 'brand', dot = true, className = '', children }: BadgeProps) {
  const t = TONES[tone];
  return (
    <span className={`inline-flex items-center gap-2 whitespace-nowrap rounded-pill px-3 text-label-sm ${t.box} ${className}`}>
      {dot && <span className={`h-2 w-2 shrink-0 rounded-full ${t.dot}`} aria-hidden="true" />}
      {children}
    </span>
  );
}

interface TrackPillProps {
  label: string;
  selected: boolean;
  onSelect: () => void;
  /** Roving tabindex: only the selected pill (or the first) is tabbable. */
  tabbable: boolean;
  onKeyDown?: (e: React.KeyboardEvent<HTMLButtonElement>) => void;
  buttonRef?: (el: HTMLButtonElement | null) => void;
}

/** Figma Component/TrackPill — a radio option styled as a pill. Use inside role="radiogroup". */
export function TrackPill({ label, selected, onSelect, tabbable, onKeyDown, buttonRef }: TrackPillProps) {
  return (
    <button
      ref={buttonRef}
      type="button"
      role="radio"
      aria-checked={selected}
      tabIndex={tabbable ? 0 : -1}
      onClick={onSelect}
      onKeyDown={onKeyDown}
      className={`inline-flex min-h-[44px] items-center gap-2 rounded-pill px-4 py-3 text-label-sm transition-colors ${
        selected
          ? 'border-[1.5px] border-brand bg-brand-subtle text-brand'
          : 'border border-line bg-canvas text-body hover:border-line-strong hover:bg-subtle'
      }`}
    >
      <span
        className={`relative flex h-4 w-4 shrink-0 items-center justify-center rounded-full border ${
          selected ? 'border-brand bg-canvas' : 'border-line bg-canvas'
        }`}
        aria-hidden="true"
      >
        {selected && <span className="h-2 w-2 rounded-full bg-brand" />}
      </span>
      {label}
    </button>
  );
}
