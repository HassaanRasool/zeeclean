import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { InstantQuoteCalculator } from '@/components/calculator/InstantQuoteCalculator';
import { WhyChooseUs } from '@/components/features/WhyChooseUs';
import { ProcessSteps } from '@/components/features/ProcessSteps';
import { TestimonialList } from '@/components/testimonials/TestimonialList';
import { FaqSection } from '@/components/faq/FaqSection';
import { BookingBar } from '@/components/layout/BookingBar';
import { Footer } from '@/components/layout/Footer';
import { ServiceGrid } from '@/components/services/ServiceGrid';
import { createWhatsAppLink } from '@/data/companyConfig';

export function HomePage() {
  const whatsappUrl = createWhatsAppLink(
    'Hi Zee Services! I visited your website and would like a price and available time.'
  );

  return (
    <>
      <Header />
      <main className="flex-1">
        <Hero whatsappUrl={whatsappUrl} />
        <ServiceGrid />
        <InstantQuoteCalculator />
        <ProcessSteps />
        <WhyChooseUs />
        <TestimonialList />
        <FaqSection />
      </main>
      <Footer />
      <BookingBar whatsappUrl={whatsappUrl} />
    </>
  );
}
