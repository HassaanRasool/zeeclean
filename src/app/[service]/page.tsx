import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { Check } from 'lucide-react';
import { Breadcrumbs } from '@/components/Breadcrumbs';
import { JsonLd } from '@/components/JsonLd';
import { LahoreTitle } from '@/components/PageIntro';
import { PhotoHero } from '@/components/PhotoHero';
import { FaqSection } from '@/components/faq/FaqSection';
import { PageShell, quoteLink } from '@/components/layout/PageShell';
import { QuoteSection } from '@/components/lead/QuoteSection';
import { ServiceIcon } from '@/components/services/ServiceIcon';
import { ServiceCard } from '@/components/services/ServiceCard';
import { SITE_URL } from '@/data/companyConfig';
import { SERVICES, getService } from '@/data/services';
import { pageMetadata } from '@/lib/pageMetadata';

type Props = { params: Promise<{ service: string }> };

export const dynamicParams = false;

export const generateStaticParams = () => SERVICES.map((s) => ({ service: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const service = getService((await params).service);
  if (!service) return {};
  const metadata = pageMetadata(`/${service.slug}`, service.title, service.description, service.image);
  return service.draft ? { ...metadata, robots: { index: false } } : metadata;
}

export default async function ServicePage({ params }: Props) {
  const service = getService((await params).service);
  if (!service) notFound();

  return (
    <PageShell service={service.name}>
      {!service.draft && (
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'Service',
          name: service.h1,
          serviceType: service.name,
          description: service.description,
          url: `${SITE_URL}/${service.slug}`,
          areaServed: { '@type': 'City', name: 'Lahore' },
          provider: { '@id': `${SITE_URL}/#business` },
        }}
      />
      )}
      <PhotoHero
        image={service.image}
        alt={service.alt}
        icon={<ServiceIcon slug={service.slug} className="w-32 h-32 lg:w-52 lg:h-52 text-parrot" />}
        whatsappUrl={quoteLink(service.name)}
        title={<LahoreTitle text={service.h1} />}
        breadcrumbs={
          <Breadcrumbs
            trail={[
              { name: 'Services', path: '/services' },
              { name: service.name, path: `/${service.slug}` },
            ]}
          />
        }
      >
        {service.price && <p className="text-2xl font-bold text-white">{service.price}</p>}
        <p>{service.intro}</p>
      </PhotoHero>

      <div className="wrap relative -mt-12 lg:-mt-24">
        <section className="rounded-3xl bg-white border border-line p-6 lg:p-12 grid lg:grid-cols-2 gap-10 lg:gap-16 shadow-[0_10px_30px_-12px_rgb(6_23_53/0.25)]">
          <div>
            <h2 className="text-3xl">{service.includesTitle ?? 'What is included'}</h2>
            <TickList items={service.includes} />
          </div>
          <div>
            <h2 className="text-3xl">Why book it</h2>
            <TickList items={service.benefits} />
          </div>
        </section>
      </div>

      <section className="wrap py-20 lg:py-28">
        <h2 className="text-4xl lg:text-5xl">Our process</h2>
        <ol className="mt-10 grid sm:grid-cols-2 lg:grid-flow-col lg:auto-cols-fr lg:grid-cols-none gap-8">
          {service.process.map(([title, text], i) => (
            <li key={title} className="border-t-3 border-parrot pt-5">
              <h3 className="text-xl">
                {i + 1}. {title}
              </h3>
              <p className="mt-2 text-lg text-slate">{text}</p>
            </li>
          ))}
        </ol>
      </section>

      <div className="bg-fog">
        <div className="wrap py-20 lg:py-24 space-y-12">
          {service.sections.map((section) => (
            <section key={section.heading} className="grid lg:grid-cols-[1fr_1.4fr] gap-3 lg:gap-16">
              <h2 className="text-2xl lg:text-3xl">{section.heading}</h2>
              <p className="text-lg text-slate">{section.text}</p>
            </section>
          ))}
        </div>
      </div>

      <FaqSection faqs={service.faqs} />
      <QuoteSection service={service.name} />

      <section className="wrap py-20 lg:py-28">
        <h2 className="text-3xl lg:text-4xl">You may also need</h2>
        <ul className="mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {service.related.slice(0, 3).map((slug) => {
            const related = getService(slug);
            return related && (
              <li key={slug}>
                <ServiceCard service={related} />
              </li>
            );
          })}
        </ul>
      </section>
    </PageShell>
  );
}

const TickList = ({ items }: { items: string[] }) => (
  <ul className="mt-5 space-y-3 text-lg">
    {items.map((item) => (
      <li key={item} className="flex gap-3">
        <Check className="w-6 h-6 mt-0.5 shrink-0 text-leaf" /> {item}
      </li>
    ))}
  </ul>
);
