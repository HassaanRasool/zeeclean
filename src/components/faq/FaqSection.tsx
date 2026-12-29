import { ChevronDown } from 'lucide-react';
import { FAQS } from '@/data/servicesData';

export const FaqSection = () => (
  <section id="faq" className="py-16 lg:py-24">
    <div className="max-w-4xl mx-auto px-4 sm:px-6">
      <h2 className="text-5xl sm:text-7xl">Questions</h2>
      <div className="mt-8 border-b border-line">
        {FAQS.map((faq) => (
          <details key={faq.q} className="group border-t border-line">
            <summary className="flex items-center justify-between gap-4 py-5 text-xl font-bold cursor-pointer list-none [&::-webkit-details-marker]:hidden">
              {faq.q}
              <ChevronDown className="w-6 h-6 shrink-0 text-sun transition-transform group-open:rotate-180" />
            </summary>
            <p className="pb-6 text-lg text-mist">{faq.a}</p>
          </details>
        ))}
      </div>
    </div>
  </section>
);
