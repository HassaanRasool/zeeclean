import Image from 'next/image';
import { Bug, PaintRoller, Wrench, Zap } from 'lucide-react';
import { Header } from '@/components/Header';
import { PhotoHero } from '@/components/PhotoHero';
import { FaqSection } from '@/components/faq/FaqSection';
import { BookingBar } from '@/components/layout/BookingBar';
import { Footer } from '@/components/layout/Footer';
import { LeadForm } from '@/components/lead/LeadForm';
import { ServiceGrid } from '@/components/services/ServiceGrid';
import { COMPANY_CONFIG, createWhatsAppLink } from '@/data/companyConfig';
import { REPAIR_SERVICES } from '@/data/servicesData';

const QUICK_FACTS = [
  { label: 'Sofa cleaning', value: 'Rs. 350', note: 'per seat' },
  { label: 'Carpet cleaning', value: 'Rs. 25', note: 'per sq ft' },
  { label: 'Home deep cleaning', value: 'Rs. 8,000', note: 'starting price' },
  { label: 'Open every day', value: '7 days', note: '9 AM to 10 PM' },
];

const REPAIR_ICONS = [Bug, Zap, Wrench, PaintRoller];

const STEPS = [
  { title: 'Send your details', text: 'Tell us the service and your area on WhatsApp. Photos help us quote faster.' },
  { title: 'Agree the price and time', text: 'We reply with a price and an available slot.' },
  { title: 'We come to you', text: 'Our team arrives with the equipment and does the work at your place.' },
];

export function HomePage() {
  const whatsappUrl = createWhatsAppLink(
    'Hi Zee Services! I visited your website and would like a price and available time.'
  );

  return (
    <>
      <Header />
      <main className="flex-1">
        <PhotoHero
          image="/products/zee-team-sofa-cleaning-lahore.jpg"
          alt="Zee Services team member in uniform cleaning a white sofa"
          whatsappUrl={whatsappUrl}
          title={
            <>
              Cleaning services <span className="text-parrot">in Lahore</span>
            </>
          }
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

        <section className="wrap pb-20 lg:pb-28">
          <h2 className="text-2xl lg:text-3xl">Repairs and pest control</h2>
          <ul className="mt-5 grid grid-cols-2 lg:grid-cols-4 gap-3 lg:gap-5">
            {REPAIR_SERVICES.map((name, i) => {
              const Icon = REPAIR_ICONS[i];
              return (
                <li key={name}>
                  <a
                    href={createWhatsAppLink(`Hi Zee Services! I need ${name.toLowerCase()} service. Please share the price and available time.`)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block h-full rounded-2xl bg-fog hover:bg-navy hover:text-white p-5 transition-colors"
                  >
                    <Icon className="w-7 h-7 text-leaf" />
                    <span className="block mt-4 text-lg font-bold">{name}</span>
                    <span className="opacity-80">Ask on WhatsApp</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="about" className="bg-fog">
          <div className="wrap py-20 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div className="relative aspect-[4/3] rounded-3xl overflow-hidden">
              <Image
                src="/products/zee_sofa_scrub.jpg"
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

        <section id="contact" className="bg-navy text-white">
          <div className="wrap py-20 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
            <div>
              <h2 className="text-4xl lg:text-5xl">
                Tell us what needs <span className="text-parrot">cleaning or fixing</span>
              </h2>
              <p className="mt-5 text-lg text-white/85">Fill in the form and it opens WhatsApp with your details ready to send.</p>
              <p className="mt-6 text-lg">
                Prefer to talk?{' '}
                <a href={COMPANY_CONFIG.phoneHref} className="font-bold underline underline-offset-4 decoration-parrot">
                  Call 0327 1770370
                </a>
              </p>
            </div>
            <div className="rounded-3xl bg-white text-navy p-6 sm:p-9">
              <LeadForm />
            </div>
          </div>
        </section>

        <FaqSection />
      </main>
      <Footer />
      <BookingBar whatsappUrl={whatsappUrl} />
    </>
  );
}
