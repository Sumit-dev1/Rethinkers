/** Figma Component/MilestoneItem — year (or step number) tag, title and detail. Render inside an <ol>. */
export function MilestoneItem({ year, title, detail }: { year: string; title: string; detail: string }) {
  return (
    <li className="flex items-start gap-4">
      <span className="shrink-0 rounded-sm bg-brand-subtle px-2 py-1 text-label-sm text-brand">{year}</span>
      <div className="flex flex-col gap-1">
        <p className="text-[16px] font-semibold leading-[26px] text-heading">{title}</p>
        <p className="text-body-sm text-body">{detail}</p>
      </div>
    </li>
  );
}
