import Link from 'next/link';
import { PhotoHero } from '@/components/PhotoHero';
import { QuickQuote } from '@/components/home/QuickQuote';
import { ServiceExplorer } from '@/components/services/ServiceExplorer';
import { PageShell, quoteLink } from '@/components/layout/PageShell';
import { GoogleRating } from '@/components/GoogleRating';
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
    <section className="wrap py-14 lg:py-20">
      <h2 className="mb-6 lg:mb-8 text-3xl lg:text-4xl">
        Our services <span className="text-leaf">in Lahore</span>
      </h2>
      <ServiceExplorer />
    </section>
    <section className="bg-fog">
      <div className="wrap py-12 lg:py-16 flex flex-wrap items-center justify-between gap-6">
        <GoogleRating />
        <Link href="/reviews" className="btn bg-navy text-white hover:bg-deep">
          Read our reviews
        </Link>
      </div>
    </section>
  </PageShell>
);
