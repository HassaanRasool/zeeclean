import { Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '@/data/companyConfig';

/** Phone-only bar that keeps booking one tap away. Larger screens have the buttons in the header. */
export const BookingBar = ({ whatsappUrl }: { whatsappUrl: string }) => (
  <section aria-label="Quick contact" className="lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1.7fr_1fr] gap-2.5 px-4 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] bg-white border-t border-line">
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-green px-3 py-3">
      WhatsApp us
    </a>
    <a href={COMPANY_CONFIG.phoneHref} className="btn bg-navy text-white px-3 py-3">
      <Phone className="w-5 h-5" /> Call
    </a>
  </section>
);
