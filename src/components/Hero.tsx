import { ArrowRight, MessageCircle, Phone } from 'lucide-react';
import { COMPANY_CONFIG, createWhatsAppLink } from '@/data/companyConfig';
import { SERVICES } from '@/data/servicesData';

const BOARD = [
  { id: 'sofa-cleaning', label: 'Sofa cleaning' },
  { id: 'carpet-cleaning', label: 'Carpet cleaning' },
  { id: 'deep-cleaning', label: 'Home deep cleaning' },
  { id: 'mattress-cleaning', label: 'Mattress cleaning' },
];

export const Hero = () => {
  const whatsappUrl = createWhatsAppLink(
    'Hi Zee Services! I visited your website and would like a price and available time.'
  );

  return (
    <section id="hero" className="bg-slate-900 text-white pt-36 sm:pt-44 pb-16 sm:pb-24">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_1fr] gap-14 lg:gap-20 items-center">
        <div className="space-y-7">
          <h1 className="text-[2.6rem] leading-[1.08] sm:text-6xl font-extrabold tracking-tight text-balance">
            A cleaner home, without leaving home.
          </h1>
          <p className="text-lg text-slate-200 leading-relaxed max-w-lg">
            We wash your sofas, carpets, mattresses and whole house at your doorstep, anywhere in Lahore.
          </p>
          <div className="flex flex-col sm:flex-row gap-3">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-leaf-light hover:bg-white text-slate-950 font-bold text-lg transition-colors"
            >
              <MessageCircle className="w-5 h-5" /> Book on WhatsApp
            </a>
            <a
              href={COMPANY_CONFIG.phoneHref}
              className="flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-white/40 hover:border-white font-bold text-lg transition-colors"
            >
              <Phone className="w-5 h-5" /> Call now
            </a>
          </div>
        </div>

        {/* Rate board shaped like the house in the logo */}
        <div className="relative max-w-md w-full mx-auto">
          <svg viewBox="0 0 40 40" aria-hidden="true" className="absolute right-0 -top-2 w-14 text-leaf-light">
            <path d="M20 0c1.6 13 7 18.4 20 20-13 1.600-18.400 7-20 20-1.600-13-7-18.400-20-20 13-1.600 18.400-7 20-20Z" fill="currentColor" />
          </svg>
          <svg viewBox="0 0 400 120" aria-hidden="true" className="block w-full -mb-px">
            <path d="M200 0 400 120H0Z" fill="#fff" />
            <path d="M176 62h22v20h-22zM202 62h22v20h-22zM176 86h22v20h-22zM202 86h22v20h-22z" fill="#0a2550" />
          </svg>
          <div className="bg-white text-slate-900 px-6 pt-3 pb-6">
            <h2 className="text-2xl font-extrabold text-center">Our rates</h2>
            <ul className="mt-3">
              {BOARD.map(({ id, label }) => (
                <li key={id} className="border-b border-slate-200">
                  <a href={`/${id}`} className="flex items-baseline justify-between gap-4 py-3.5 hover:text-leaf">
                    <span className="font-semibold">{label}</span>
                    <span className="font-bold text-right">
                      {SERVICES.find((s) => s.id === id)?.startingPrice.replace('Starts from', 'From')}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
            <a href="#services" className="mt-5 flex items-center justify-center gap-2 font-bold text-teal-600 hover:underline">
              See all services <ArrowRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};
