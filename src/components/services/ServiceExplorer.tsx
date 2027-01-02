'use client';

import { useParams } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Building2, HardHat, SprayCan, Sun, Wrench } from 'lucide-react';
import { ServiceTile } from '@/components/services/ServiceTile';
import { DIVISIONS } from '@/data/services';

const ICONS = [SprayCan, Wrench, HardHat, Sun, Building2];

/** One button per service group. Only the chosen group's services show, and all of them stay in the HTML for search engines. */
export const ServiceExplorer = () => {
  const [active, setActive] = useState(0);
  const root = useRef<HTMLDivElement>(null);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);
  const params = useParams();

  const choose = (index: number) => {
    setActive(index);
    tabs.current[index]?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  // Links such as /services#technical open that group. `params` changes on every navigation, including hash-only ones.
  useEffect(() => {
    const openFromHash = () => {
      const index = DIVISIONS.findIndex((d) => `#${d.id}` === window.location.hash);
      if (index < 0) return;
      setActive(index);
      root.current?.scrollIntoView();
    };
    const timer = setTimeout(openFromHash);
    window.addEventListener('hashchange', openFromHash);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('hashchange', openFromHash);
    };
  }, [params]);

  const handleKeys = (e: React.KeyboardEvent) => {
    const step = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (active + step + DIVISIONS.length) % DIVISIONS.length;
    choose(next);
    tabs.current[next]?.focus({ preventScroll: true });
  };

  return (
    <div ref={root} data-explorer>
      <noscript>
        <style>{'[role=tabpanel][hidden]{display:block!important}'}</style>
      </noscript>
      <div
        role="tablist"
        aria-label="Service groups"
        onKeyDown={handleKeys}
        className="-mx-5 sm:mx-0 px-5 sm:px-0 flex gap-1 lg:gap-4 overflow-x-auto border-b border-line [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
      >
        {DIVISIONS.map((d, i) => {
          const Icon = ICONS[i];
          return (
            <button
              key={d.id}
              ref={(el) => {
                tabs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`tab-${d.id}`}
              aria-controls={`panel-${d.id}`}
              aria-selected={i === active}
              tabIndex={i === active ? 0 : -1}
              onClick={() => choose(i)}
              className="shrink-0 min-w-23 flex flex-col items-center gap-2 px-3 lg:px-5 pt-2 pb-3 border-b-4 border-transparent text-slate font-bold cursor-pointer transition-colors duration-300 hover:text-navy focus-visible:-outline-offset-3 aria-selected:text-leaf aria-selected:border-parrot"
            >
              <Icon strokeWidth={1.75} className="w-8 h-8" />
              {d.short}
            </button>
          );
        })}
      </div>
      {DIVISIONS.map((d, i) => (
        <div key={d.id} role="tabpanel" id={`panel-${d.id}`} aria-labelledby={`tab-${d.id}`} hidden={i !== active} className="pt-6 lg:pt-8 animate-rise">
          <h3 className="text-2xl lg:text-3xl">{d.name}</h3>
          <p className="mt-1.5 text-lg text-slate">{d.text}</p>
          <ul className="mt-5 grid grid-cols-2 lg:grid-cols-3 gap-3 lg:gap-5">
            {[...d.services, ...d.more].map((service) => (
              <li key={typeof service === 'string' ? service : service.slug}>
                <ServiceTile service={service} />
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
};
