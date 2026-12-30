'use client';

import { WHATSAPP_URL, createWhatsAppLink } from '@/data/companyConfig';
import { REPAIR_SERVICES, SERVICES } from '@/data/services';
import { readField } from '@/lib/formFields';
import { trackLead } from '@/lib/tracking';

const FIELD = 'mt-1.5 w-full h-13 px-4 rounded-xl border border-slate/50 bg-white text-lg font-normal text-navy';

export const QuickQuote = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const service = readField(e.currentTarget, 'quote-service');
    const area = readField(e.currentTarget, 'quote-area');
    trackLead('lead_form_submit', { service });
    window.open(
      createWhatsAppLink(`Hi Zee Services! I would like a price.\n\nService: ${service}\nArea: ${area}`),
      '_blank',
      'noopener'
    );
  };

  return (
    <div className="wrap relative -mt-12 lg:-mt-20">
      {/* Works without JavaScript too; see LeadForm for why the fields have no names. */}
      <form
        action={WHATSAPP_URL}
        target="_blank"
        onSubmit={handleSubmit}
        className="rounded-3xl bg-white border border-line p-5 lg:p-7 grid lg:grid-cols-[1.2fr_1.2fr_auto] gap-4 lg:items-end shadow-[0_18px_40px_-18px_rgb(6_23_53/0.35)]"
      >
        <input type="hidden" name="text" value="Hi Zee Services! I would like a price." />
        <label className="font-bold">
          What do you need?
          <select id="quote-service" defaultValue="Sofa cleaning" className={FIELD}>
            {[...SERVICES.map((s) => s.name), ...REPAIR_SERVICES].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label className="font-bold">
          Your area in Lahore
          <input id="quote-area" required placeholder="e.g. Johar Town" className={FIELD} />
        </label>
        <button type="submit" className="btn-green h-13">
          Get my price
        </button>
      </form>
    </div>
  );
};
