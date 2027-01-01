import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { ComingSoon } from '@/components/services/ComingSoon';
import { MoreServices } from '@/components/services/MoreServices';
import { ServiceCard } from '@/components/services/ServiceCard';
import { DIVISIONS } from '@/data/services';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata(
  '/services',
  'Home Services in Lahore: Full List | Zee Services',
  'All Zee Services in one place: sofa, carpet, mattress, curtain and deep cleaning, plus care for your home and office in Lahore. Book on WhatsApp.'
);

export default function ServicesPage() {
  return (
    <PageShell>
      <PageIntro name="Services" path="/services" title="Home and Facility Services in Lahore">
        <p>Pick a service to see what is included and how it works. Not sure which one you need? Send us a photo on WhatsApp.</p>
      </PageIntro>
      <nav aria-label="Service groups" className="wrap pt-10 lg:pt-14">
        <ul className="flex flex-wrap gap-2.5">
          {DIVISIONS.map((d) => (
            <li key={d.id}>
              <a href={`#${d.id}`} className="block rounded-xl border border-line px-4 py-2.5 font-bold hover:border-leaf hover:text-leaf">
                {d.name}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <div className="wrap py-14 lg:py-20 space-y-16 lg:space-y-20">
        {DIVISIONS.map((d) => (
          <section key={d.id} id={d.id}>
            <h2 className="text-3xl lg:text-4xl">{d.name}</h2>
            <p className="mt-2 text-lg text-slate">{d.text}</p>
            {d.services.length > 0 && (
              <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
                {d.services.map((service) => (
                  <li key={service.slug}>
                    <ServiceCard service={service} />
                  </li>
                ))}
              </ul>
            )}
            <MoreServices names={d.more} />
          </section>
        ))}
      </div>
      <ComingSoon />
    </PageShell>
  );
}
