import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import type { Service } from '@/data/services';

export const ServiceCard = ({ service }: { service: Service }) => (
  <Link
    href={`/${service.slug}`}
    className="group h-full flex sm:block items-center rounded-2xl border border-line bg-white overflow-hidden hover:border-leaf transition-colors"
  >
    <span className="relative block shrink-0 self-stretch w-32 sm:w-full min-h-28 sm:h-52">
      <Image src={service.image} alt="" fill sizes="(min-width: 640px) 370px, 128px" className="object-cover" />
    </span>
    <span className="flex flex-1 items-center justify-between gap-3 p-4 sm:p-6">
      <span>
        <span className="block font-display text-xl lg:text-2xl font-extrabold tracking-tight leading-tight">{service.name}</span>
        <span className="block mt-1 text-slate">{service.price ?? service.summary}</span>
      </span>
      <ArrowRight className="w-5 h-5 shrink-0 text-leaf transition-transform group-hover:translate-x-1" />
    </span>
  </Link>
);
