import Image from 'next/image';
import Link from 'next/link';
import { PhotoHero } from '@/components/PhotoHero';
import { FaqSection } from '@/components/faq/FaqSection';
import { PageShell, quoteLink } from '@/components/layout/PageShell';
import { QuoteSection } from '@/components/lead/QuoteSection';
import { RepairServices } from '@/components/services/RepairServices';
import { ServiceGrid } from '@/components/services/ServiceGrid';
import { COMPANY_CONFIG } from '@/data/companyConfig';
import { HOME_FAQS } from '@/data/services';

const QUICK_FACTS = [
  { label: 'Sofa cleaning', value: 'Rs. 350', note: 'per seat' },
  { label: 'Carpet cleaning', value: 'Rs. 25', note: 'per sq ft' },
  { label: 'Home deep cleaning', value: 'Rs. 8,000', note: 'starting price' },
  { label: 'Open every day', value: '7 days', note: '9 AM to 10 PM' },
];

const STEPS = [
  { title: 'Send your details', text: 'Tell us the service and your area on WhatsApp. Photos help us quote faster.' },
  { title: 'Agree the price and time', text: 'We reply with a price and an available slot.' },
  { title: 'We come to you', text: 'Our team arrives with the equipment and does the work at your place.' },
];

export function HomePage() {
  return (
    <PageShell>
        <PhotoHero
          image="/images/zee-team-sofa-cleaning-lahore.jpg"
          alt="Zee Services team member in uniform cleaning a white sofa"
          whatsappUrl={quoteLink()}
          title="Cleaning Services in Lahore for Homes and Offices"
        >
          <p className="text-xl lg:text-2xl font-bold text-white">{COMPANY_CONFIG.tagline}.</p>
          <p>Sofas, carpets, mattresses, full homes and offices, cleaned at your place.</p>
        </PhotoHero>

        <dl className="wrap relative -mt-18 lg:-mt-20 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
          {QUICK_FACTS.map((fact) => (
            <div key={fact.label} className="flex flex-col rounded-2xl bg-white border border-line p-4 lg:p-6 shadow-[0_10px_30px_-12px_rgb(6_23_53/0.25)]">
              <dt className="font-bold text-slate">{fact.label}</dt>
              <dd className="mt-2">
                <span className="block font-display text-[1.7rem] lg:text-4xl font-extrabold tracking-tight">{fact.value}</span>
                <span className="text-leaf font-bold">{fact.note}</span>
              </dd>
            </div>
          ))}
        </dl>

        <ServiceGrid />

        <RepairServices />

        <section id="about" className="bg-fog">
          <div className="wrap py-20 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src="/images/sofa-machine-scrubbing-zee-services.jpg"
                alt="Machine scrubbing a white sofa during a Zee Services job"
                fill
                sizes="(min-width: 1024px) 520px, 100vw"
                className="object-cover"
              />
            </div>
            <div>
              <h2 className="text-4xl lg:text-5xl">One team for your home and office</h2>
              <p className="mt-5 text-lg text-slate">
                Zee Services is based in Pak Arab Housing Society on Ferozepur Road. We clean sofas, carpets, mattresses,
                curtains and complete homes across Lahore, and we also handle pest control, electrical, plumbing and
                painting work.
              </p>
              <p className="mt-4 text-lg text-slate">You message one number and we arrange the rest.</p>
              <Link href="/about-us" className="mt-6 inline-block font-bold underline underline-offset-4 decoration-parrot decoration-2 hover:text-leaf">
                More about Zee Services
              </Link>
            </div>
          </div>
        </section>

        <section id="booking" className="wrap py-20 lg:py-28">
          <h2 className="text-4xl lg:text-5xl">How to book</h2>
          <ol className="mt-10 grid lg:grid-cols-3 gap-8 lg:gap-12">
            {STEPS.map((step, i) => (
              <li key={step.title} className="border-t-3 border-parrot pt-5">
                <h3 className="text-2xl">
                  {i + 1}. {step.title}
                </h3>
                <p className="mt-2 text-lg text-slate">{step.text}</p>
              </li>
            ))}
          </ol>
        </section>

        <QuoteSection />
        <FaqSection faqs={HOME_FAQS} />
    </PageShell>
  );
}
