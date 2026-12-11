interface FilterTabProps {
  label: string;
  count: number;
  active: boolean;
  onClick: () => void;
  controls: string;
}

/** Figma Component/FilterTab — Default (outline) and Active (Cobalt) states. */
export function FilterTab({ label, count, active, onClick, controls }: FilterTabProps) {
  return (
    <button
      type="button"
      aria-pressed={active}
      aria-controls={controls}
      onClick={onClick}
      className={`inline-flex min-h-[40px] shrink-0 items-center whitespace-nowrap rounded-pill px-4 py-2 text-label-sm transition-colors ${
        active ? 'bg-brand text-white' : 'border border-line bg-canvas text-body hover:border-line-strong hover:bg-subtle'
      }`}
    >
      {label} ({count})
    </button>
  );
}
