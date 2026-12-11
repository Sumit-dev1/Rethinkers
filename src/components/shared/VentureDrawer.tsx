import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ExternalLink, X } from 'lucide-react';
import { useDialog } from '../../hooks/useDialog';
import { VerifiedVenture } from '../../data/ventures';
import { buttonClasses } from '../ui/buttonStyles';

interface VentureDrawerProps {
  venture: VerifiedVenture | null;
  onClose: () => void;
}

export function VentureDrawer({ venture, onClose }: VentureDrawerProps) {
  const panelRef = useRef<HTMLDivElement>(null);
  useDialog(venture !== null, panelRef, onClose);

  if (!venture) return null;

  return (
    <div
      className="fixed inset-0 z-50"
      role="dialog"
      aria-modal="true"
      aria-labelledby="venture-drawer-title"
    >
      <div className="fixed inset-0 bg-ink/50" onClick={onClose} aria-hidden="true" />

      <div
        ref={panelRef}
        className="fixed inset-y-0 right-0 flex w-full max-w-lg flex-col overflow-y-auto border-l border-line bg-paper shadow-lift"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-paper/95 px-6 py-4 backdrop-blur-md">
          <span className="label text-accent">Venture details</span>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex min-h-[44px] min-w-[44px] items-center justify-center rounded-ctl border border-line-strong text-fg transition-colors hover:bg-sand"
            aria-label="Close venture details"
          >
            <X className="h-5 w-5" aria-hidden="true" />
          </button>
        </div>

        <div className="flex-1 space-y-6 p-6 sm:p-8">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className={venture.isActive ? 'tag tag-accent' : 'tag'}>{venture.statusLabel}</span>
            <span className="text-[14px] text-fg-mute">{venture.timeline}</span>
          </div>

          <div>
            <p className="label text-accent">{venture.sector}</p>
            <h2 id="venture-drawer-title" className="mt-2 text-[28px] leading-snug">
              {venture.name}
            </h2>
          </div>

          <p className="text-[16px] leading-relaxed text-fg-soft">{venture.summary}</p>

          <div className="card p-5">
            <p className="label text-fg-mute">Background</p>
            <ul className="mt-3 space-y-3">
              {venture.detailedNotes.map((note) => (
                <li key={note} className="flex items-start gap-3 text-[15px] leading-relaxed text-fg-soft">
                  <Check className="mt-1 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  <span>{note}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-panel border border-line bg-sand p-5">
            <p className="label text-fg-mute">Registry reference</p>
            <p className="mt-1 break-words text-[14px] font-medium text-fg">{venture.identifier}</p>
            <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
              <span className="text-[13px] text-fg-mute">Source: {venture.sourceName}</span>
              {venture.sourceUrl && (
                <a
                  href={venture.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-[14px] font-semibold text-accent transition-colors hover:text-fg"
                >
                  <span>View public source</span>
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
          </div>
        </div>

        <div className="sticky bottom-0 flex flex-col gap-3 border-t border-line bg-sand p-6 sm:flex-row sm:items-center sm:justify-between">
          <Link
            to="/contact#inquiry-form"
            onClick={onClose}
            className={buttonClasses('primary', 'light')}
          >
            <span>Discuss a related mandate</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
          <button type="button" onClick={onClose} className={buttonClasses('secondary', 'light')}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
