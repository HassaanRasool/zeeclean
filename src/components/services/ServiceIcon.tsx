import {
  AirVent, BedDouble, Bug, Building2, Cctv, CookingPot, Disc3, Droplets, Gem, Hammer, HardHat, Lamp, PaintRoller, PanelsTopLeft, PartyPopper, Refrigerator, ShowerHead, ShieldCheck, ShoppingBag, Sun, Trees, Truck, UtensilsCrossed, WashingMachine, Wrench,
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
  'floor-polishing': Disc3,
  sanitization: ShieldCheck,
  'water-filtration': Droplets,
  'event-catering': PartyPopper,
  'office-meals': UtensilsCrossed,
  'pakistani-food': CookingPot,
  'home-food-delivery': ShoppingBag,
};

/** Stands in for the photo of a service that does not have one yet. */
export const ServiceIcon = ({ slug, className }: { slug: string; className: string }) => {
  const Icon = ICONS[slug] ?? Wrench;
  return <Icon strokeWidth={1.5} className={className} />;
};
