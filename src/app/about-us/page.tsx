import Image from 'next/image';
import Link from 'next/link';
import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { QuoteSection } from '@/components/lead/QuoteSection';
import { COMPANY_CONFIG } from '@/data/companyConfig';
import { DIVISIONS } from '@/data/services';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata(
  '/about-us',
  'About Zee Services | Home & Facility Services Lahore',
  'Meet Zee Services, a Lahore team for home cleaning, facility care and maintenance. See how we work and how to reach us, 9 AM to 10 PM.'
);

export default function AboutPage() {
  return (
    <PageShell>
      <PageIntro name="About us" path="/about-us" title="About Zee Services">
        <p>{COMPANY_CONFIG.tagline}.</p>
      </PageIntro>

      <section className="wrap py-20 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <h2 className="text-4xl lg:text-5xl">Who we are</h2>
          <p className="mt-5 text-lg text-slate">
            Zee Services is based in Pak Arab Housing Society on Ferozepur Road and works across Lahore. We clean sofas,
            carpets, mattresses, curtains, complete homes and offices.
          </p>
          <p className="mt-4 text-lg text-slate">
            We also take technical maintenance, construction, solar, pest control, moving and catering work, so you can reach
            us on one number for all of it.
          </p>
        </div>
        <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
          <Image
            src="/images/sofa-machine-scrubbing-zee-services.jpg"
            alt="Zee Services team member scrubbing a sofa with a brush machine"
            fill
            sizes="(min-width: 1024px) 520px, 100vw"
            className="object-cover"
          />
        </div>
      </section>

      <section className="bg-fog">
        <div className="wrap py-20 lg:py-24 grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-16">
          <h2 className="text-4xl lg:text-5xl">How we work</h2>
          <div className="space-y-4 text-lg text-slate">
            <p>We ask for photos and your area first, so the quote matches the job.</p>
            <p>We agree the price and time with you before the team comes.</p>
            <p>If a stain or mark is unlikely to come out, we tell you before we start.</p>
          </div>
        </div>
      </section>

      <section className="wrap py-20 lg:py-28">
        <h2 className="text-4xl lg:text-5xl">What we do</h2>
        <div className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {DIVISIONS.map((d) => (
            <div key={d.id}>
              <h3 className="text-xl">{d.name}</h3>
              <p className="mt-3 text-lg text-slate">{[...d.services.map((s) => s.name), ...d.more].join(', ')}</p>
              <Link href={`/services#${d.id}`} className="mt-3 inline-block font-bold underline underline-offset-4 decoration-line hover:text-leaf">
                See details
              </Link>
            </div>
          ))}
        </div>
      </section>
      <QuoteSection />
    </PageShell>
  );
}
