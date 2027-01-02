import { GoogleRating } from '@/components/GoogleRating';
import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = {
  ...pageMetadata('/reviews', 'Zee Services Reviews | Cleaning Services Lahore', 'Read what customers say about Zee Services on Google.'),
  robots: { index: false },
};

/** Add chosen reviews here, word for word from Google, and remove noindex then. */
export default function ReviewsPage() {
  return (
    <PageShell>
      <PageIntro name="Reviews" path="/reviews" title="What Our Customers Say">
        <GoogleRating />
      </PageIntro>
      <section className="wrap py-16 lg:py-24">
        <h2 className="text-3xl lg:text-4xl">Read them on Google</h2>
        <p className="mt-4 max-w-2xl text-lg text-slate">
          Our reviews are on our Google Business Profile, written by our customers. If we have worked for you, please add yours.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <a href="https://g.page/r/CTyetcytCu0sEBM" target="_blank" rel="noopener noreferrer" className="btn bg-navy text-white hover:bg-deep">
            Read reviews on Google
          </a>
          <a href="https://g.page/r/CTyetcytCu0sEBM/review" target="_blank" rel="noopener noreferrer" className="btn border border-line hover:border-leaf">
            Write a review
          </a>
        </div>
      </section>
    </PageShell>
  );
}
