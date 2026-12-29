import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { QuoteSection } from '@/components/lead/QuoteSection';
import { RepairServices } from '@/components/services/RepairServices';
import { ServiceCard } from '@/components/services/ServiceCard';
import { SERVICE_GROUPS } from '@/data/services';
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
      <div className="wrap py-16 lg:py-24 space-y-16">
        {SERVICE_GROUPS.map(({ group, services }) => (
          <section key={group}>
            <h2 className="text-3xl lg:text-4xl">{group}</h2>
            <ul className="mt-6 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
              {services.map((service) => (
                <li key={service.slug}>
                  <ServiceCard service={service} />
                </li>
              ))}
            </ul>
          </section>
        ))}
      </div>
      <RepairServices />
      <QuoteSection />
    </PageShell>
  );
}
