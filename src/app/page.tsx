'use client';

import React, { useState } from 'react';
import { Header } from '@/components/Header';
import { Hero } from '@/components/Hero';
import { ServiceTabs } from '@/components/ServiceTabs';
import { BeforeAfterSlider } from '@/components/beforeAfter/BeforeAfterSlider';
import { InstantQuoteCalculator } from '@/components/calculator/InstantQuoteCalculator';
import { WhyChooseUs } from '@/components/features/WhyChooseUs';
import { ProcessSteps } from '@/components/features/ProcessSteps';
import { TestimonialSlider } from '@/components/testimonials/TestimonialSlider';
import { FaqSection } from '@/components/faq/FaqSection';
import { Footer } from '@/components/layout/Footer';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { ServiceModal } from '@/components/services/ServiceModal';
import { ServiceItem, SERVICES } from '@/data/servicesData';

export default function Home() {
  const [selectedService, setSelectedService] = useState<ServiceItem | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const handleSelectServiceById = (serviceId: string) => {
    const found = SERVICES.find((s) => s.id === serviceId);
    if (found) {
      setSelectedService(found);
    }
  };

  const handleSearchService = (query: string) => {
    setSearchQuery(query);
  };

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased selection:bg-teal-500 selection:text-white">
      {/* Navbar */}
      <Header onSelectService={handleSelectServiceById} />

      {/* Main Content Sections */}
      <main className="flex-1">
        <Hero onSearchService={handleSearchService} />
        <ServiceTabs onOpenModal={(s) => setSelectedService(s)} filterQuery={searchQuery} />
        <BeforeAfterSlider />
        <InstantQuoteCalculator />
        <WhyChooseUs />
        <ProcessSteps />
        <TestimonialSlider />
        <FaqSection />
      </main>

      {/* Footer & Floating WhatsApp Widget */}
      <Footer />
      <FloatingWhatsApp />

      {/* Service Detail Modal */}
      <ServiceModal service={selectedService} onClose={() => setSelectedService(null)} />
    </div>
  );
}
