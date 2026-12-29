import Image from 'next/image';
import { SERVICES } from '@/data/servicesData';

// Wide tiles fill a row on phones and half a row on large screens.
const TILES: { id: string; label: string; wide?: boolean; image?: string; position?: string }[] = [
  { id: 'sofa-cleaning', label: 'Sofa', wide: true, image: '/products/zee_sofa_scrub.jpg' },
  { id: 'carpet-cleaning', label: 'Carpet' },
  { id: 'mattress-cleaning', label: 'Mattress' },
  { id: 'deep-cleaning', label: 'Full home deep clean', wide: true, image: '/products/plastic_tank_after.jpg' },
  { id: 'curtain-cleaning', label: 'Curtains' },
  { id: 'car-detailing', label: 'Car detailing' },
  { id: 'solar-panel-cleaning', label: 'Solar panels', wide: true, position: 'object-bottom' },
  { id: 'chair-cleaning', label: 'Chairs' },
  { id: 'plastic-water-tank-cleaning', label: 'Plastic water tank' },
  { id: 'commercial-deep-cleaning', label: 'Offices', wide: true },
  { id: 'cement-water-tank-cleaning', label: 'Cement water tank', wide: true },
];

export const ServiceGrid = () => (
  <section id="services" className="pt-10 lg:pt-24">
    <h2 className="max-w-7xl mx-auto px-4 sm:px-6 text-5xl sm:text-7xl">Pick a service</h2>
    <ul className="mt-6 lg:mt-10 grid grid-cols-2 lg:grid-cols-4 gap-1.5 p-1.5">
      {TILES.map(({ id, label, wide, image, position = '' }) => {
        const service = SERVICES.find((s) => s.id === id);
        if (!service) return null;
        return (
          <li key={id} className={wide ? 'col-span-2' : ''}>
            <a
              href={`/${id}`}
              className={`group relative block overflow-hidden lg:h-80 focus-visible:-outline-offset-4 ${wide ? 'h-68' : 'h-53'}`}
            >
              <Image
                src={image ?? service.image}
                alt=""
                fill
                sizes={wide ? '(min-width: 1024px) 50vw, 100vw' : '(min-width: 1024px) 25vw, 50vw'}
                className={`object-cover transition-transform duration-500 group-hover:scale-105 ${position}`}
              />
              <span className="absolute inset-0 bg-linear-to-b from-transparent from-30% to-black/85" />
              <span className="absolute inset-x-3.5 bottom-3">
                <span
                  className={`block font-display font-extrabold uppercase leading-[0.95] ${wide ? 'text-[2.9rem] lg:text-6xl' : 'text-3xl lg:text-4xl'}`}
                >
                  {label}
                </span>
                <span className="block mt-1 text-lg font-semibold leading-snug text-sun">{service.startingPrice}</span>
              </span>
            </a>
          </li>
        );
      })}
    </ul>
    <p className="max-w-7xl mx-auto px-4 sm:px-6 mt-4 text-mist">
      Prices can change with size, material and condition.
    </p>
  </section>
);
