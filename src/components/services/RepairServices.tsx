import { BedDouble, Bug, PaintRoller, Wrench, Zap } from 'lucide-react';
import { quoteLink } from '@/components/layout/PageShell';
import { REPAIR_SERVICES } from '@/data/services';

const ICONS = [Bug, BedDouble, Zap, Wrench, PaintRoller];

export const RepairServices = () => (
  <section className="wrap pb-20 lg:pb-28">
    <h2 className="text-3xl lg:text-4xl">Home maintenance and pest control</h2>
    <ul className="mt-6 grid lg:grid-cols-5 gap-3">
      {REPAIR_SERVICES.map((name, i) => {
        const Icon = ICONS[i];
        return (
          <li key={name}>
            <a
              href={quoteLink(name)}
              target="_blank"
              rel="noopener noreferrer"
              className="flex lg:block items-center gap-4 h-full rounded-2xl bg-fog hover:bg-navy hover:text-white p-4 lg:p-5 transition-colors"
            >
              <Icon className="w-7 h-7 shrink-0 text-leaf" />
              <span className="flex-1 lg:block lg:mt-4 text-lg font-bold leading-tight">{name}</span>
              <span className="lg:block lg:mt-1">Ask on WhatsApp</span>
            </a>
          </li>
        );
      })}
    </ul>
  </section>
);
