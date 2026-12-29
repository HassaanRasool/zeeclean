import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { InstantQuoteCalculator } from '@/components/calculator/InstantQuoteCalculator';
import { WhyChooseUs } from '@/components/features/WhyChooseUs';
import { ProcessSteps } from '@/components/features/ProcessSteps';
import { TestimonialSlider } from '@/components/testimonials/TestimonialSlider';
import { FaqSection } from '@/components/faq/FaqSection';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { ServiceList } from '@/components/services/ServiceList';

export function HomePage() {
  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <Header />
      <main className="flex-1">
        <Hero />
        <ServiceList />
        <InstantQuoteCalculator />
        <WhyChooseUs />
        <ProcessSteps />
        <TestimonialSlider />
        <FaqSection />
      </main>
      <Footer />
      <FloatingWhatsApp showGreeting={false} />
    </div>
  );
}
