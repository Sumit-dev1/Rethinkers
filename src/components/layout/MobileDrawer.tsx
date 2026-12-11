import { useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ArrowRight, X } from 'lucide-react';
import { useDialog } from '../../hooks/useDialog';
import { SITE_CONFIG } from '../../data/siteConfig';
import { buttonClasses } from '../ui/buttonStyles';
import { Wordmark } from './Wordmark';
import { INQUIRY_FORM_PATH, NAV_LINKS, isNavActive } from './navLinks';

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
}

const SECONDARY_ROUTES = [
  { label: 'All mandates', to: '/mandates' },
  { label: 'Leadership', to: '/leadership' },
  { label: 'Press & media kit', to: '/insights#press' },
];

/** Mobile menu drawer for the NavBar (Breakpoint=Mobile). */
export function MobileDrawer({ open, onClose }: MobileDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  const { pathname, hash } = useLocation();
  useDialog(open, panelRef, onClose);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 xl:hidden" role="dialog" aria-modal="true" aria-label="Site navigation">
      <div className="fixed inset-0 bg-inverse/40" onClick={onClose} aria-hidden="true" />

      <div ref={panelRef} className="fixed inset-y-0 right-0 flex w-full max-w-sm flex-col overflow-y-auto bg-canvas shadow-raised">
        <div className="flex min-h-[68px] items-center justify-between gap-3 border-b border-line px-5">
          <Link to="/" onClick={onClose} className="min-w-0" aria-label="Rethinkers Advisory LLP — Home">
            <Wordmark />
          </Link>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-line text-heading transition-colors hover:bg-subtle"
            aria-label="Close navigation menu"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 px-5 py-6" aria-label="Mobile">
          <ul className="divide-y divide-line border-y border-line">
            {NAV_LINKS.map((item) => {
              const active = isNavActive(item.to, pathname, hash);
              return (
                <li key={item.label}>
                  <Link
                    to={item.to}
                    onClick={onClose}
                    aria-current={active ? 'page' : undefined}
                    className={`flex min-h-[56px] items-center justify-between text-h4 transition-colors ${
                      active ? 'text-brand' : 'text-heading hover:text-brand'
                    }`}
                  >
                    {item.label}
                    <ArrowRight className="h-5 w-5 text-muted" aria-hidden="true" />
                  </Link>
                </li>
              );
            })}
          </ul>

          <p className="label mt-8 text-muted">More</p>
          <ul className="mt-2">
            {SECONDARY_ROUTES.map((item) => (
              <li key={item.to}>
                <Link to={item.to} onClick={onClose} className="flex min-h-[44px] items-center text-label-sm text-body hover:text-brand">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="space-y-3 border-t border-line p-5">
          <Link to={INQUIRY_FORM_PATH} onClick={onClose} className={buttonClasses('primary', 'light', 'w-full')}>
            <span>Start a conversation</span>
            <ArrowRight className="h-5 w-5" aria-hidden="true" />
          </Link>
          <p className="text-center text-body-sm text-muted">{SITE_CONFIG.footprint}</p>
        </div>
      </div>
    </div>
  );
}
