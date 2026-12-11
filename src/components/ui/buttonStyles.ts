export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'inverse';
export type Tone = 'light' | 'dark';

// Figma Component/Button: Label/Button, 16px/24px padding, radius/md.
const BASE =
  'inline-flex min-h-[48px] items-center justify-center gap-2 rounded-md text-label-btn transition-colors duration-150 disabled:cursor-not-allowed disabled:opacity-55';

const PADDED = 'px-6 py-3';

const VARIANTS: Record<Tone, Record<ButtonVariant, string>> = {
  light: {
    primary: `${PADDED} bg-brand text-white hover:bg-brand-hover`,
    secondary: `${PADDED} border-[1.5px] border-brand bg-canvas text-brand hover:bg-brand-subtle`,
    ghost: 'px-1 py-3 text-brand hover:text-brand-hover',
    inverse: `${PADDED} bg-canvas text-brand hover:bg-brand-subtle`,
  },
  // On navy / Cobalt surfaces.
  dark: {
    primary: `${PADDED} bg-canvas text-brand hover:bg-brand-subtle`,
    secondary: `${PADDED} border-[1.5px] border-white/60 bg-transparent text-white hover:bg-white/10`,
    ghost: 'px-1 py-3 text-white hover:text-brand-border',
    inverse: `${PADDED} bg-canvas text-brand hover:bg-brand-subtle`,
  },
};

/** Class string for any <Link>, <a> or <button> that should look like a button. */
export function buttonClasses(variant: ButtonVariant = 'primary', tone: Tone = 'light', extra = '') {
  return `${BASE} ${VARIANTS[tone][variant]} ${extra}`.trim();
}

/** Inline text link in Cobalt. */
export function textLinkClasses(tone: Tone = 'light', extra = '') {
  const colour = tone === 'light' ? 'text-brand hover:text-brand-hover' : 'text-white hover:text-brand-border';
  return `inline-flex min-h-[44px] items-center gap-1.5 text-label-btn transition-colors ${colour} ${extra}`.trim();
}
