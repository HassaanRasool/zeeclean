import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Header } from '@/components/Header';
import { JsonLd } from '@/components/JsonLd';
import { PhotoHero } from '@/components/PhotoHero';
import { LeadForm } from '@/components/lead/LeadForm';
import { BookingBar } from '@/components/layout/BookingBar';
import { Footer } from '@/components/layout/Footer';
import { SITE_URL, createWhatsAppLink } from '@/data/companyConfig';
import { SERVICES, shortName } from '@/data/servicesData';

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => SERVICES.map((s) => ({ service: s.id }));

const getService = async (params: Props['params']) => {
  const { service: id } = await params;
  return SERVICES.find((s) => s.id === id);
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = await getService(params);
  if (!service) return {};
  const title = `${shortName(service)} in Lahore`;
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

  const name = shortName(service);
  const whatsappUrl = createWhatsAppLink(service.whatsappMessage);
  return (
    <>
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

      <main className="flex-1">
        <PhotoHero
          image={service.image}
          alt=""
          whatsappUrl={whatsappUrl}
          title={
            <>
              {name} <span className="block text-sun">in Lahore</span>
            </>
          }
        >
          <p className="text-3xl font-bold text-white">{service.startingPrice}</p>
          <p>{service.shortDescription}</p>
          <p className="text-base">The final price can change with size, material and condition.</p>
        </PhotoHero>

        <section className="max-w-7xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-14">
            <div>
              <h2 className="text-5xl sm:text-6xl">What you get</h2>
              <ul className="mt-6 border-b border-line text-xl font-semibold">
                {service.inclusions.map((item) => (
                  <li key={item} className="border-t border-line py-3.5">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-5xl sm:text-6xl">How we do it</h2>
              <ol className="mt-6 space-y-6">
                {service.process.map((step, idx) => (
                  <li key={step.title}>
                    <h3 className="font-display text-3xl font-extrabold uppercase text-sun">
                      {idx + 1}. {step.title}
                    </h3>
                    <p className="text-lg text-mist">{step.desc}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-6 text-lg">Usual time: {service.estimatedTime}</p>
            </div>
          </div>
          <div className="bg-white text-ink p-5 sm:p-10 -mx-4 sm:mx-0 [color-scheme:light]">
            <LeadForm serviceId={service.id} />
          </div>
        </section>
      </main>

      <Footer />
      <BookingBar whatsappUrl={whatsappUrl} />
    </>
  );
}
