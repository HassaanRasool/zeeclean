import { HomeHero } from '@/components/home/HomeHero';
import { QuickQuote } from '@/components/home/QuickQuote';
import { ServiceSections } from '@/components/home/ServiceSections';
import { FaqSection } from '@/components/faq/FaqSection';
import { PageShell } from '@/components/layout/PageShell';
import { ComingSoon } from '@/components/services/ComingSoon';
import { HOME_FAQS } from '@/data/services';

export const HomePage = () => (
  <PageShell>
    <HomeHero />
    <QuickQuote />
    <ServiceSections />
    <ComingSoon />
    <FaqSection faqs={HOME_FAQS} />
  </PageShell>
);
