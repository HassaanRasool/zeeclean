import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { SERVICES, shortName } from '@/data/servicesData';

// Only rates the owner has confirmed are shown here.
const FEATURED: { id: string; label: string; text: string; image?: string }[] = [
  { id: 'sofa-cleaning', label: 'Sofa cleaning', text: 'Rs. 350 per seat' },
  { id: 'carpet-cleaning', label: 'Carpet cleaning', text: 'Rs. 25 per sq ft' },
  { id: 'deep-cleaning', label: 'Home deep cleaning', text: 'From Rs. 8,000', image: '/products/plastic_tank_after.jpg' },
  { id: 'mattress-cleaning', label: 'Mattress cleaning', text: 'Single, double and king size' },
  { id: 'curtain-cleaning', label: 'Curtain cleaning', text: 'Curtains, drapes and blinds' },
  { id: 'commercial-deep-cleaning', label: 'Commercial cleaning', text: 'Offices, shops and buildings' },
];

const MORE = SERVICES.filter((s) => !FEATURED.some((f) => f.id === s.id));

export const ServiceGrid = () => (
  <section id="services" className="wrap py-20 lg:py-28">
    <h2 className="text-4xl lg:text-5xl">Our services</h2>
    <ul className="mt-8 lg:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
      {FEATURED.map(({ id, label, text, image }) => (
        <li key={id}>
          <a
            href={`/${id}`}
            className="group h-full flex sm:block items-center rounded-2xl border border-line overflow-hidden hover:border-leaf transition-colors"
          >
            <span className="relative block shrink-0 self-stretch w-32 sm:w-full min-h-28 sm:h-52">
              <Image
                src={image ?? SERVICES.find((s) => s.id === id)!.image}
                alt=""
                fill
                sizes="(min-width: 640px) 370px, 128px"
                className="object-cover"
              />
            </span>
            <span className="flex flex-1 items-center justify-between gap-3 p-4 sm:p-6">
              <span>
                <span className="block font-display text-xl lg:text-2xl font-extrabold tracking-tight leading-tight">{label}</span>
                <span className="block mt-1 text-slate">{text}</span>
              </span>
              <ArrowRight className="w-5 h-5 shrink-0 text-leaf transition-transform group-hover:translate-x-1" />
            </span>
          </a>
        </li>
      ))}
    </ul>
    <p className="mt-7 text-lg text-slate">
      We also do{' '}
      {MORE.map((s, i) => (
        <span key={s.id}>
          {i > 0 && (i === MORE.length - 1 ? ' and ' : ', ')}
          <a href={`/${s.id}`} className="font-bold text-navy underline underline-offset-4 decoration-parrot hover:text-leaf">
            {shortName(s).toLowerCase()}
          </a>
        </span>
      ))}
      .
    </p>
  </section>
);
