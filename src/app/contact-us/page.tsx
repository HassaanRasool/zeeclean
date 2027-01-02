import { PageIntro } from '@/components/PageIntro';
import { PageShell, quoteLink } from '@/components/layout/PageShell';
import { LeadForm } from '@/components/lead/LeadForm';
import { COMPANY_CONFIG } from '@/data/companyConfig';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata(
  '/contact-us',
  'Contact Zee Services Lahore | 0327 1770370',
  'Call or WhatsApp Zee Services at 0327 1770370, 24 hours a day. Tell us the service, your area and a time that suits you.'
);

export default function ContactPage() {
  return (
    <PageShell>
      <PageIntro name="Contact us" path="/contact-us" title="Contact Zee Services">
        <p>WhatsApp is the easiest way to reach us, because you can send photos of the job.</p>
      </PageIntro>
      <div className="wrap py-16 lg:py-24 grid lg:grid-cols-2 gap-14 lg:gap-16">
        <div className="space-y-12 text-lg">
          <section>
            <h2 className="text-3xl">WhatsApp or call</h2>
            <p className="mt-3 font-display text-4xl font-extrabold tracking-tight">{COMPANY_CONFIG.displayPhone}</p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a href={quoteLink()} target="_blank" rel="noopener noreferrer" className="btn-green">
                Open WhatsApp
              </a>
              <a href={COMPANY_CONFIG.phoneHref} className="btn bg-navy text-white hover:bg-leaf">
                Call now
              </a>
            </div>
            <p className="mt-5 text-slate">
              Email:{' '}
              <a href={`mailto:${COMPANY_CONFIG.email}`} className="font-bold text-navy underline underline-offset-4 decoration-parrot">
                {COMPANY_CONFIG.email}
              </a>
            </p>
          </section>
          <section>
            <h2 className="text-3xl">Location and hours</h2>
            <p className="mt-3 text-slate">{COMPANY_CONFIG.address}</p>
            <p className="mt-1 text-slate">{COMPANY_CONFIG.hours}</p>
          </section>
        </div>
        <section className="rounded-3xl bg-fog p-6 sm:p-9">
          <h2 className="text-3xl mb-6">Send your booking details</h2>
          <LeadForm hideTitle />
        </section>
      </div>
    </PageShell>
  );
}
