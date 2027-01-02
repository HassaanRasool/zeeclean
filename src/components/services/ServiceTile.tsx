import Image from 'next/image';
import Link from 'next/link';
import { ServiceIcon } from '@/components/services/ServiceIcon';
import type { Service } from '@/data/services';

export const ServiceTile = ({ service }: { service: Service }) => (
  <Link
    href={`/${service.slug}`}
    className="group relative flex flex-col justify-end h-full aspect-[4/5] sm:aspect-[4/3] rounded-2xl overflow-hidden bg-linear-to-br from-[#134089] to-deep p-4 lg:p-6 text-white transition-transform duration-200 active:scale-[0.97]"
  >
    {service.image ? (
      <>
        <Image
          src={service.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 350px, 50vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <span className="absolute inset-0 bg-linear-to-t from-deep via-deep/25 to-transparent" />
      </>
    ) : (
      <ServiceIcon slug={service.slug} className="absolute left-4 top-4 lg:left-6 lg:top-6 w-11 h-11 lg:w-14 lg:h-14 text-parrot" />
    )}
    <span className="relative">
      <span className="block font-display text-lg lg:text-2xl font-extrabold tracking-tight leading-tight">{service.name}</span>
      <span className="block mt-1 text-white/90">{service.price ?? 'See details'}</span>
    </span>
  </Link>
);
