import Image from 'next/image';
import Link from 'next/link';
import {
  AirVent, BedDouble, Bug, Building2, Cctv, Hammer, HardHat, Lamp, PaintRoller, PanelsTopLeft, Refrigerator, ShowerHead, Sun, Trees, Truck, UtensilsCrossed, WashingMachine, Wrench,
} from 'lucide-react';
import { quoteLink } from '@/components/layout/PageShell';
import type { Service } from '@/data/services';

const ICONS: Record<string, typeof Wrench> = {
  'Laundry and fabric care': WashingMachine,
  Plumbing: ShowerHead,
  'AC service and repair': AirVent,
  'Appliance installation and repair': Refrigerator,
  Handyman: Hammer,
  Painting: PaintRoller,
  'Construction and renovation': HardHat,
  'Interior design': Lamp,
  'Glass, aluminium and fabrication': PanelsTopLeft,
  'Gardening and landscaping': Trees,
  'Solar system installation': Sun,
  'Security and smart home': Cctv,
  'Pest control': Bug,
  'Bed bugs treatment': BedDouble,
  'Facility and property management': Building2,
  'Moving and relocation': Truck,
  'Food and catering': UtensilsCrossed,
};

const TILE =
  'group relative flex flex-col justify-end h-full aspect-[4/5] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-linear-to-br from-[#134089] to-deep p-4 lg:p-6 text-white transition-transform duration-200 active:scale-[0.97]';

/** Opens the service page, or WhatsApp while the service has no page yet. */
export const ServiceTile = ({ service }: { service: Service | string }) => {
  if (typeof service === 'string') {
    const Icon = ICONS[service] ?? Wrench;
    return (
      <a href={quoteLink(service)} target="_blank" rel="noopener noreferrer" className={TILE}>
        <Icon strokeWidth={1.5} className="absolute left-4 top-4 lg:left-6 lg:top-6 w-11 h-11 lg:w-14 lg:h-14 text-parrot" />
        <Label name={service} note="Ask on WhatsApp" />
      </a>
    );
  }
  return (
    <Link href={`/${service.slug}`} className={TILE}>
      <Image
        src={service.image}
        alt=""
        fill
        sizes="(min-width: 1024px) 350px, 50vw"
        className="object-cover transition-transform duration-500 group-hover:scale-105"
      />
      <span className="absolute inset-0 bg-linear-to-t from-deep via-deep/25 to-transparent" />
      <Label name={service.name} note={service.price ?? 'See details'} />
    </Link>
  );
};

const Label = ({ name, note }: { name: string; note: string }) => (
  <span className="relative">
    <span className="block font-display text-lg lg:text-2xl font-extrabold tracking-tight leading-tight">{name}</span>
    <span className="block mt-1 text-white/90">{note}</span>
  </span>
);
