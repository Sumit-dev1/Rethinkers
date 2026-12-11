import { useEffect, useRef, useState } from 'react';
import type { Engagement } from '../../data/engagements';
import { MandateCard } from './MandateCard';

/**
 * Recent mandates: a 3-column grid from md up, and a horizontal swipe carousel
 * with dot indicators below md (Figma Mandates/Carousel + Mandates/Pager, 390px).
 */
export function MandateCarousel({ items, labelledBy }: { items: Engagement[]; labelledBy?: string }) {
  const trackRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);

  // Track which card is most visible as the user swipes.
  useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof IntersectionObserver === 'undefined') return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.intersectionRatio >= 0.6) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { root: track, threshold: [0.6] }
    );
    Array.from(track.children).forEach((child) => observer.observe(child));
    return () => observer.disconnect();
  }, [items.length]);

  const goTo = (index: number) => {
    const track = trackRef.current;
    const card = track?.children[index] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({ left: card.offsetLeft - track.offsetLeft, behavior: 'smooth' });
  };

  return (
    <div>
      <ul
        ref={trackRef}
        aria-labelledby={labelledBy}
        className="no-scrollbar -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-smooth px-5 pb-1 sm:-mx-8 sm:px-8 md:mx-0 md:grid md:grid-cols-2 md:gap-6 md:overflow-visible md:px-0 lg:grid-cols-3"
      >
        {items.map((item, i) => (
          <li
            key={item.name}
            data-index={i}
            className="flex w-[85%] max-w-[320px] shrink-0 snap-start scroll-ml-5 sm:scroll-ml-8 md:w-auto md:max-w-none"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${items.length}: ${item.name}`}
          >
            <MandateCard item={item} className="w-full" />
          </li>
        ))}
      </ul>

      <div className="mt-6 flex items-center gap-2 md:hidden">
        {items.map((item, i) => (
          <button
            key={item.name}
            type="button"
            onClick={() => goTo(i)}
            aria-label={`Show ${item.name}`}
            aria-current={active === i ? 'true' : undefined}
            className="group flex h-6 items-center"
          >
            <span
              className={`block h-2 rounded-[4px] transition-all duration-200 ${
                active === i ? 'w-5 bg-brand' : 'w-2 bg-line group-hover:bg-line-strong'
              }`}
            />
          </button>
        ))}
        <span className="ml-1 text-body-sm text-muted">Swipe for more</span>
      </div>
    </div>
  );
}
