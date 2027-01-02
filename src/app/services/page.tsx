import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { ComingSoon } from '@/components/services/ComingSoon';
import { ServiceExplorer } from '@/components/services/ServiceExplorer';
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
        <p>Choose a group, then pick a service to see what is included and how it works. Not sure which one you need? Send us a photo on WhatsApp.</p>
      </PageIntro>
      <section className="wrap py-10 lg:py-16">
        <h2 className="sr-only">Service groups</h2>
        <ServiceExplorer />
      </section>
      <ComingSoon />
    </PageShell>
  );
}
