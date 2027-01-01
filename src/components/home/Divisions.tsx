import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { DIVISIONS } from '@/data/services';

/** Everything besides cleaning, kept short so the cleaning rates above stay the first thing people see. */
export const Divisions = () => (
  <section className="bg-fog">
    <div className="wrap py-14 lg:py-20">
      <h2 className="text-3xl lg:text-4xl">More than cleaning</h2>
      <ul className="mt-6 lg:mt-8 grid sm:grid-cols-2 gap-4 lg:gap-6">
        {DIVISIONS.slice(1).map((d) => (
          <li key={d.id}>
            <Link href={`/services#${d.id}`} className="group flex h-full items-center gap-4 rounded-2xl bg-white border border-line p-5 lg:p-7 hover:border-leaf transition-colors">
              <span className="flex-1">
                <span className="block font-display text-xl lg:text-2xl font-extrabold tracking-tight leading-tight">{d.name}</span>
                <span className="block mt-2 text-slate">{[...d.services.map((s) => s.name), ...d.more].slice(0, 3).join(', ')}</span>
              </span>
              <ArrowRight className="w-5 h-5 shrink-0 text-leaf transition-transform group-hover:translate-x-1" />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
