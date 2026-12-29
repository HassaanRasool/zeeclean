'use client';

import { createWhatsAppLink } from '@/data/companyConfig';
import { REPAIR_SERVICES, SERVICES } from '@/data/services';
import { trackLead } from '@/lib/tracking';

const FIELD = 'mt-1.5 w-full h-13 px-4 rounded-xl border border-slate/50 bg-white text-lg font-normal text-navy';

export const QuickQuote = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const service = String(data.get('service'));
    trackLead('lead_form_submit', { service });
    window.open(
      createWhatsAppLink(`Hi Zee Services! I would like a price.\n\nService: ${service}\nArea: ${String(data.get('area')).trim()}`),
      '_blank',
      'noopener'
    );
  };

  return (
    <div className="wrap relative -mt-12 lg:-mt-20">
      <form
        onSubmit={handleSubmit}
        className="rounded-3xl bg-white border border-line p-5 lg:p-7 grid lg:grid-cols-[1.2fr_1.2fr_auto] gap-4 lg:items-end shadow-[0_18px_40px_-18px_rgb(6_23_53/0.35)]"
      >
        <label className="font-bold">
          What do you need?
          <select name="service" defaultValue="Sofa cleaning" className={FIELD}>
            {[...SERVICES.map((s) => s.name), ...REPAIR_SERVICES].map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <label className="font-bold">
          Your area in Lahore
          <input name="area" required placeholder="e.g. Johar Town" className={FIELD} />
        </label>
        <button type="submit" className="btn-green h-13">
          Get my price
        </button>
      </form>
    </div>
  );
};
