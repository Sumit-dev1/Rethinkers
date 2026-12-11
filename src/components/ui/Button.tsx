import type { ButtonHTMLAttributes, ReactNode } from 'react';
import { Link, type LinkProps } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { buttonClasses, type ButtonVariant, type Tone } from './buttonStyles';

interface CommonProps {
  variant?: ButtonVariant;
  tone?: Tone;
  /** Trailing arrow, as in the Figma Button "showArrow" property. */
  arrow?: boolean;
  className?: string;
  children: ReactNode;
}

function Content({ children, arrow }: { children: ReactNode; arrow?: boolean }) {
  return (
    <>
      <span>{children}</span>
      {arrow && <ArrowRight className="h-5 w-5 shrink-0" strokeWidth={2} aria-hidden="true" />}
    </>
  );
}

type ButtonProps = CommonProps & Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'children' | 'className'>;

/** Figma Component/Button as a <button>. Variants: Primary (Cobalt), Secondary (outline), Ghost, Inverse. */
export function Button({ variant = 'primary', tone = 'light', arrow, className = '', children, type = 'button', ...rest }: ButtonProps) {
  return (
    <button type={type} className={buttonClasses(variant, tone, className)} {...rest}>
      <Content arrow={arrow}>{children}</Content>
    </button>
  );
}

type ButtonLinkProps = CommonProps & Omit<LinkProps, 'children' | 'className'>;

/** Figma Component/Button as a router link. */
export function ButtonLink({ variant = 'primary', tone = 'light', arrow, className = '', children, ...rest }: ButtonLinkProps) {
  return (
    <Link className={buttonClasses(variant, tone, className)} {...rest}>
      <Content arrow={arrow}>{children}</Content>
    </Link>
  );
}
