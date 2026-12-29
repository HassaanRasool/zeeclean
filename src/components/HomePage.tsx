import { PhotoHero } from '@/components/PhotoHero';
import { QuickQuote } from '@/components/home/QuickQuote';
import { ServiceSections } from '@/components/home/ServiceSections';
import { FaqSection } from '@/components/faq/FaqSection';
import { PageShell, quoteLink } from '@/components/layout/PageShell';
import { ComingSoon } from '@/components/services/ComingSoon';
import { COMPANY_CONFIG } from '@/data/companyConfig';
import { HOME_FAQS } from '@/data/services';

export const HomePage = () => (
  <PageShell>
    <PhotoHero
      image="/images/zee-services-building-illustration.jpg"
      alt="Illustration of a modern office building with Zee Services written on top"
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
    <ServiceSections />
    <ComingSoon />
    <FaqSection faqs={HOME_FAQS} />
  </PageShell>
);
