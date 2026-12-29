import { COMPANY_CONFIG } from '@/data/companyConfig';

/** Phone-only bar that keeps booking one tap away. Larger screens have the buttons in the header. */
export const BookingBar = ({ whatsappUrl }: { whatsappUrl: string }) => (
  <div className="lg:hidden fixed inset-x-0 bottom-0 z-40 grid grid-cols-[1.6fr_1fr] pb-[env(safe-area-inset-bottom)] bg-sun text-ink font-display text-2xl font-bold uppercase">
    <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="h-17 grid place-items-center">
      Book on WhatsApp
    </a>
    <a href={COMPANY_CONFIG.phoneHref} className="h-17 grid place-items-center bg-white">
      Call
    </a>
  </div>
);
