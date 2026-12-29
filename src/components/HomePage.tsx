import { FaqSection } from '@/components/faq/FaqSection';
import { HomeHero } from '@/components/home/HomeHero';
import { ServiceSections } from '@/components/home/ServiceSections';
import { PageShell } from '@/components/layout/PageShell';
import { ComingSoon } from '@/components/services/ComingSoon';
import { HOME_FAQS } from '@/data/services';

export const HomePage = () => (
  <PageShell darkHeader>
    <HomeHero />
    <ServiceSections />
    <ComingSoon />
    <FaqSection faqs={HOME_FAQS} />
  </PageShell>
);
