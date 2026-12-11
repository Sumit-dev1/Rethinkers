import type { ReactNode } from 'react';
import type { Tone } from './buttonStyles';

interface EyebrowProps {
  children: ReactNode;
  tone?: Tone;
  className?: string;
}

/** Label/Eyebrow in Cobalt (white-ish on dark surfaces). */
export function Eyebrow({ children, tone = 'light', className = '' }: EyebrowProps) {
  return (
    <p className={`label ${tone === 'light' ? 'text-brand' : 'text-brand-border'} ${className}`}>{children}</p>
  );
}
