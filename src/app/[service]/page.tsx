import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CheckCircle2, Clock, MapPin, MessageCircle, Phone } from 'lucide-react';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { LeadForm } from '@/components/lead/LeadForm';
import { FloatingWhatsApp } from '@/components/layout/FloatingWhatsApp';
import { Footer } from '@/components/layout/Footer';
import { COMPANY_CONFIG, SITE_URL, createWhatsAppLink } from '@/data/companyConfig';
import { SERVICES } from '@/data/servicesData';

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => SERVICES.map((s) => ({ service: s.id }));

const getService = async (params: Props['params']) => {
  const { service: id } = await params;
  return SERVICES.find((s) => s.id === id);
};

// "Sofa Cleaning Service" -> "Sofa Cleaning", "Deep Cleaning (Home / Apartment)" -> "Deep Cleaning"
const shortName = (title: string) => title.replace(/\s*\(.*\)$/, '').replace(/ Service$/, '');

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService(params);
  if (!service) return {};
  const title = `${shortName(service.title)} in Lahore`;
  const description = `${service.shortDescription} Doorstep service in Lahore. Book on WhatsApp or call 0327 1770370.`;
  return {
    title,
    description,
    alternates: { canonical: `/${service.id}` },
    openGraph: { title, description, url: `/${service.id}`, images: [{ url: service.afterImage }] },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  if (!service) notFound();

  const name = shortName(service.title);
  const whatsappUrl = createWhatsAppLink(service.whatsappMessage);
  const others = SERVICES.filter((s) => s.id !== service.id);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900 font-sans antialiased">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: `${name} in Lahore`,
          description: service.shortDescription,
          url: `${SITE_URL}/${service.id}`,
          areaServed: { '@type': 'City', name: 'Lahore' },
          provider: { '@id': `${SITE_URL}/#business` },
        }}
      />
      <Header />

      <main className="flex-1 pt-40 sm:pt-36 pb-20">
        <section className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-2 gap-10 items-center">
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-5xl font-black tracking-tight leading-tight text-balance">
              {name} in Lahore
            </h1>
            <p className="text-lg text-slate-600 leading-relaxed">{service.shortDescription}</p>
            <div>
              <p className="text-sm text-slate-500">Price</p>
              <p className="text-2xl font-extrabold text-teal-700">{service.startingPrice}</p>
              <p className="text-sm text-slate-500 mt-1">
                The final price can change with size, material and condition.
              </p>
            </div>
            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
              >
                <MessageCircle className="w-5 h-5" /> Book on WhatsApp
              </a>
              <a
                href={COMPANY_CONFIG.phoneHref}
                className="flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-300 hover:border-teal-600 text-slate-800 font-bold"
              >
                <Phone className="w-5 h-5 text-teal-600" /> Call 0327 1770370
              </a>
            </div>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-600">
              <li className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-teal-600" /> {COMPANY_CONFIG.operatingHours}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-teal-600" /> All areas of Lahore
              </li>
            </ul>
          </div>
          <Image
            src={service.afterImage}
            alt={`${name} by Zee Services`}
            width={1200}
            height={900}
            sizes="(min-width: 1024px) 50vw, 100vw"
            preload
            className="w-full aspect-[4/3] object-cover rounded-2xl"
          />
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold">What is included</h2>
              <ul className="space-y-3">
                {service.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 mt-0.5 text-teal-600 shrink-0" /> {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold">How we do it</h2>
              <ol className="space-y-5">
                {service.process.map((step, idx) => (
                  <li key={step.title} className="flex gap-4">
                    <span className="w-8 h-8 rounded-full bg-teal-700 text-white font-bold flex items-center justify-center shrink-0">
                      {idx + 1}
                    </span>
                    <div>
                      <h3 className="font-bold">{step.title}</h3>
                      <p className="text-slate-600">{step.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
              <p className="text-slate-600">Usual time: {service.estimatedTime}</p>
            </div>
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-6 sm:p-8">
            <LeadForm serviceId={service.id} />
          </div>
        </section>

        <nav aria-label="Other services" className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 space-y-4">
          <h2 className="text-2xl font-extrabold">Other services in Lahore</h2>
          <ul className="grid sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-3">
            {others.map((s) => (
              <li key={s.id}>
                <a href={`/${s.id}`} className="text-teal-700 font-semibold hover:underline">
                  {s.title}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </main>

      <Footer />
      <FloatingWhatsApp showGreeting={false} />
    </div>
  );
}
