import Link from 'next/link';
import { ServiceCard } from '@/components/services/ServiceCard';
import { SERVICES } from '@/data/services';

const FEATURED = ['sofa-cleaning', 'carpet-cleaning', 'deep-cleaning', 'mattress-cleaning', 'curtain-cleaning', 'commercial-cleaning'];

export const ServiceGrid = () => (
  <section id="services" className="wrap py-20 lg:py-28">
    <h2 className="text-4xl lg:text-5xl">Our services</h2>
    <ul className="mt-8 lg:mt-12 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
      {FEATURED.map((slug) => (
        <li key={slug}>
          <ServiceCard service={SERVICES.find((s) => s.slug === slug)!} />
        </li>
      ))}
    </ul>
    <Link href="/services" className="btn mt-8 w-full sm:w-auto border border-navy hover:bg-navy hover:text-white">
      See all services
    </Link>
  </section>
);
