import { Header } from '@/components/Header';
import { BookingBar } from '@/components/layout/BookingBar';
import { Footer } from '@/components/layout/Footer';
import { createWhatsAppLink } from '@/data/companyConfig';

export const PageShell = ({ service, darkHeader, children }: { service?: string; darkHeader?: boolean; children: React.ReactNode }) => (
  <>
    <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-60 focus:bg-white focus:p-3">
      Skip to content
    </a>
    <Header dark={darkHeader} />
    <main id="main" className="flex-1">
      {children}
    </main>
    <Footer />
    <BookingBar whatsappUrl={quoteLink(service)} />
  </>
);

export const quoteLink = (service?: string) =>
  createWhatsAppLink(
    service
      ? `Hi Zee Services! I need ${service.toLowerCase()}. Please share the price and available time.`
      : 'Hi Zee Services! I visited your website and would like a price and available time.'
  );
