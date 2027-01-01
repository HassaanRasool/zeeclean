import { Quote } from 'lucide-react';
import { GoogleRating } from '@/components/GoogleRating';
import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = {
  ...pageMetadata('/reviews', 'Zee Services Reviews | Cleaning Services Lahore', 'Read what customers say about Zee Services on Google.'),
  robots: { index: false },
};

/** Preview layout. Replace the placeholders with real Google reviews before this goes live. */
export default function ReviewsPage() {
  return (
    <PageShell>
      <PageIntro name="Reviews" path="/reviews" title="What Our Customers Say">
        <GoogleRating />
      </PageIntro>
      <section className="wrap py-16 lg:py-24">
        <ul className="grid lg:grid-cols-3 gap-4 lg:gap-6">
          {['Sofa cleaning', 'Deep cleaning', 'Carpet cleaning'].map((service) => (
            <li key={service} className="rounded-3xl border-2 border-dashed border-line p-6 lg:p-8">
              <Quote className="w-8 h-8 text-leaf" />
              <p className="mt-4 text-lg">Yahan customer ka asli Google review aayega, unhi ke alfaaz mein.</p>
              <p className="mt-5 font-bold">Customer ka naam</p>
              <p className="text-slate">{service}</p>
            </li>
          ))}
        </ul>
        <a href="https://g.page/r/CTyetcytCu0sEBM/review" target="_blank" rel="noopener noreferrer" className="btn mt-10 bg-navy text-white hover:bg-deep">
          Write a review on Google
        </a>
      </section>
    </PageShell>
  );
}
