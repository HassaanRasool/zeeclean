import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { SERVICES } from '@/data/services';

const MAIN = ['sofa-cleaning', 'carpet-cleaning', 'deep-cleaning', 'mattress-cleaning', 'curtain-cleaning', 'commercial-cleaning'];

/** Short list on the home page; every service has its own page. */
export const ServiceList = () => (
  <section className="wrap py-14 lg:py-20">
    <h2 className="text-3xl lg:text-4xl">Our services</h2>
    <ul className="mt-5 grid sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-10 border-t border-line">
      {MAIN.flatMap((slug) => SERVICES.filter((s) => s.slug === slug)).map((service) => (
        <li key={service.slug} className="border-b border-line">
          <Link href={`/${service.slug}`} className="group flex items-center gap-3 py-4 text-lg font-bold hover:text-leaf">
            {service.name}
            {service.price && <span className="ml-auto text-base font-normal text-slate">{service.price}</span>}
            <ArrowRight className={`w-5 h-5 shrink-0 text-leaf ${service.price ? '' : 'ml-auto'}`} />
          </Link>
        </li>
      ))}
    </ul>
    <Link href="/services" className="btn mt-8 bg-navy text-white hover:bg-deep">
      See all services
    </Link>
  </section>
);
