import { LeadForm } from '@/components/lead/LeadForm';
import { COMPANY_CONFIG } from '@/data/companyConfig';

export const QuoteSection = ({ service }: { service?: string }) => (
  <section id="quote" className="bg-linear-to-br from-deep via-navy to-[#134089] text-white">
    <div className="wrap py-20 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
      <div>
        <h2 className="text-4xl lg:text-5xl">
          Get a price <span className="text-parrot">for your job</span>
        </h2>
        <p className="mt-5 text-lg text-white/85">Fill in the form and it opens WhatsApp with your details ready to send.</p>
        <p className="mt-6 text-lg">
          Prefer to talk?{' '}
          <a href={COMPANY_CONFIG.phoneHref} className="font-bold underline underline-offset-4 decoration-parrot">
            Call {COMPANY_CONFIG.displayPhone}
          </a>
        </p>
      </div>
      <div className="rounded-3xl bg-white text-navy p-6 sm:p-9">
        <LeadForm service={service} />
      </div>
    </div>
  </section>
);
