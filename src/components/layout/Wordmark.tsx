import type { Tone } from '../ui/buttonStyles';

/** Figma Component/Wordmark — Cobalt "R" mark with a Saffron accent dot, plus the name. */
export function Wordmark({ tone = 'light' }: { tone?: Tone }) {
  const dark = tone === 'dark';
  return (
    <span className="inline-flex min-w-0 items-center gap-3">
      <span
        className={`relative flex h-9 w-9 shrink-0 items-center justify-center rounded-md text-h4 ${
          dark ? 'bg-canvas text-brand' : 'bg-brand text-white'
        }`}
        aria-hidden="true"
      >
        R
        <span className="absolute left-6 top-1 h-2 w-2 rounded-full bg-saffron" />
      </span>
      <span className="flex min-w-0 flex-col whitespace-nowrap">
        <span className={`text-h4 ${dark ? 'text-white' : 'text-heading'}`}>Rethinkers</span>
        <span className={`label ${dark ? 'text-onink-soft' : 'text-muted'}`}>Advisory LLP</span>
      </span>
    </span>
  );
}
