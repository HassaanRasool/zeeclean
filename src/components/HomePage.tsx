import { PhotoHero } from '@/components/PhotoHero';
import { QuickQuote } from '@/components/home/QuickQuote';
import { ServiceList } from '@/components/home/ServiceList';
import { PageShell, quoteLink } from '@/components/layout/PageShell';
import { COMPANY_CONFIG } from '@/data/companyConfig';

export const HomePage = () => (
  <PageShell>
    <PhotoHero
      image="/images/zee-services-building-concept.jpg"
      alt="Concept image of a modern office building with a Zee Services sign"
      caption="Concept image"
      whatsappUrl={quoteLink()}
      title={
        <>
          Cleaning Services <span className="text-parrot">in Lahore</span>{' '}
          <span className="block mt-2 text-[2rem] sm:text-5xl">for Homes and Offices</span>
        </>
      }
    >
      <p>{COMPANY_CONFIG.tagline}.</p>
    </PhotoHero>
    <QuickQuote />
    <ServiceList />
  </PageShell>
);
