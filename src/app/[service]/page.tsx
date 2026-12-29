import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { CheckCircle2, MessageCircle, Phone } from 'lucide-react';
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
    openGraph: { title, description, url: `/${service.id}`, images: [{ url: service.image }] },
  };
}

export default async function ServicePage({ params }: Props) {
  const service = await getService(params);
  if (!service) notFound();

  const name = shortName(service.title);
  const whatsappUrl = createWhatsAppLink(service.whatsappMessage);
  const others = SERVICES.filter((s) => s.id !== service.id);

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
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

      <main className="flex-1 pb-20">
        <section className="bg-slate-900 text-white pt-36 sm:pt-44 pb-14 sm:pb-20">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1.1fr_1fr] gap-12 lg:gap-20 items-center">
            <div className="space-y-6">
              <h1 className="text-[2.6rem] leading-[1.08] sm:text-6xl font-extrabold tracking-tight text-balance">
                {name} in Lahore
              </h1>
              <p className="text-lg text-slate-200 leading-relaxed">{service.shortDescription}</p>
              <div>
                <p className="text-3xl font-extrabold text-leaf-light">{service.startingPrice}</p>
                <p className="text-slate-300 mt-1">The final price can change with size, material and condition.</p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-center gap-2 px-7 py-4 rounded-full bg-leaf-light hover:bg-white text-slate-950 font-bold text-lg transition-colors"
                >
                  <MessageCircle className="w-5 h-5" /> Book on WhatsApp
                </a>
                <a
                  href={COMPANY_CONFIG.phoneHref}
                  className="flex items-center justify-center gap-2 px-7 py-4 rounded-full border-2 border-white/40 hover:border-white font-bold text-lg transition-colors"
                >
                  <Phone className="w-5 h-5" /> Call now
                </a>
              </div>
            </div>
            {/* Photo cut to the house shape in the logo */}
            <Image
              src={service.image}
              alt={`${name} by Zee Services`}
              width={1200}
              height={1200}
              sizes="(min-width: 1024px) 45vw, 100vw"
              preload
              className="w-full max-w-md mx-auto aspect-square object-cover [clip-path:polygon(50%_0,100%_30%,100%_100%,0_100%,0_30%)]"
            />
          </div>
        </section>

        <section className="max-w-6xl mx-auto px-4 sm:px-6 mt-16 grid lg:grid-cols-2 gap-12 items-start">
          <div className="space-y-12">
            <div className="space-y-4">
              <h2 className="text-2xl font-extrabold">What is included</h2>
              <ul className="space-y-3">
                {service.inclusions.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-slate-700">
                    <CheckCircle2 className="w-5 h-5 mt-0.5 text-leaf shrink-0" /> {item}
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
