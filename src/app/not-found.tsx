import Link from 'next/link';
import { PageShell } from '@/components/layout/PageShell';

export const metadata = { title: 'Page not found | Zee Services' };

export default function NotFound() {
  return (
    <PageShell>
      <div className="wrap py-24 lg:py-36">
        <h1 className="text-5xl lg:text-6xl">We could not find that page</h1>
        <p className="mt-5 text-lg text-slate">The link may be old or typed incorrectly.</p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href="/services" className="btn-green">See all services</Link>
          <Link href="/" className="btn border border-navy">Go to home page</Link>
        </div>
      </div>
    </PageShell>
  );
}
