import { ChevronDown } from 'lucide-react';

export const FaqSection = ({ faqs }: { faqs: { q: string; a: string }[] }) => (
  <section id="faq" className="wrap py-20 lg:py-28 grid lg:grid-cols-[1fr_1.6fr] gap-8 lg:gap-16">
    <h2 className="text-4xl lg:text-5xl">Common questions</h2>
    <div className="border-b border-line">
      {faqs.map((faq) => (
        <details key={faq.q} className="group border-t border-line">
          <summary className="flex items-center justify-between gap-4 py-5 text-lg lg:text-xl font-bold cursor-pointer list-none [&::-webkit-details-marker]:hidden">
            {faq.q}
            <ChevronDown className="w-6 h-6 shrink-0 text-leaf transition-transform group-open:rotate-180" />
          </summary>
          <p className="pb-6 text-lg text-slate">{faq.a}</p>
        </details>
      ))}
    </div>
  </section>
);
