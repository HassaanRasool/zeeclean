import {
  AirVent, BedDouble, Bug, Building2, Cctv, Gem, Hammer, HardHat, Lamp, PaintRoller, PanelsTopLeft, Refrigerator, ShowerHead, Sun, Trees, Truck, UtensilsCrossed, WashingMachine, Wrench,
} from 'lucide-react';

const ICONS: Record<string, typeof Wrench> = {
  'chandelier-cleaning': Gem,
  laundry: WashingMachine,
  plumber: ShowerHead,
  'ac-maintenance': AirVent,
  'appliance-repair': Refrigerator,
  handyman: Hammer,
  painting: PaintRoller,
  'construction-renovation': HardHat,
  'interior-design': Lamp,
  'glass-aluminium': PanelsTopLeft,
  gardening: Trees,
  'solar-installation': Sun,
  'security-smart-home': Cctv,
  'pest-control': Bug,
  'bed-bugs-treatment': BedDouble,
  'facility-management': Building2,
  'moving-services': Truck,
  catering: UtensilsCrossed,
};

/** Stands in for the photo of a service that does not have one yet. */
export const ServiceIcon = ({ slug, className }: { slug: string; className: string }) => {
  const Icon = ICONS[slug] ?? Wrench;
  return <Icon strokeWidth={1.5} className={className} />;
};
