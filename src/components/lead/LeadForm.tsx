'use client';

import { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { WHATSAPP_URL, createWhatsAppLink } from '@/data/companyConfig';
import { REPAIR_SERVICES, SERVICES } from '@/data/services';
import { readField } from '@/lib/formFields';
import { trackLead } from '@/lib/tracking';

const FIELD =
  'w-full h-13 px-4 rounded-xl border border-slate/50 bg-white text-lg font-normal text-navy';

export const LeadForm = ({ service, hideTitle }: { service?: string; hideTitle?: boolean }) => {
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  // There is no server to store enquiries, so the form hands the details to WhatsApp.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const get = (key: string) => readField(form, `lead-${key}`);
    const url = createWhatsAppLink(
      `Hi Zee Services! I want to book a service.\n\nService: ${get('service')}\nName: ${get('name')}\nPhone: ${get('phone')}\nArea: ${get('area')}`
    );
    trackLead('lead_form_submit', { service: get('service') });
    window.open(url, '_blank', 'noopener');
    setSentUrl(url);
  };

  if (sentUrl) {
    return (
      <div role="status" className="space-y-5">
        <h3 className="text-3xl">One last step</h3>
        <p className="text-lg">
          Press Send in WhatsApp so we receive your request. If WhatsApp did not open, use the button below.
        </p>
        <a
          href={sentUrl}
          target="_blank"
          rel="noopener noreferrer"
          // Already counted as lead_form_submit.
          data-lead="no"
          className="btn-green"
        >
          <MessageCircle className="w-5 h-5" /> Open WhatsApp
        </a>
      </div>
    );
  }

  return (
    // Without JavaScript the form opens WhatsApp with this short text. The fields have
    // ids but no names, so the browser never puts the customer's details in an address.
    <form action={WHATSAPP_URL} target="_blank" onSubmit={handleSubmit} className="space-y-5">
      <input type="hidden" name="text" value={`Hi Zee Services! I want to book ${service ?? 'a service'}.`} />
      {!hideTitle && <h3 className="text-3xl">Get a free quote</h3>}
      <label className="block space-y-1.5 font-bold">
        <span>Your name</span>
        <input id="lead-name" required autoComplete="name" className={FIELD} />
      </label>
      <label className="block space-y-1.5 font-bold">
        <span>Phone number</span>
        <input
          id="lead-phone"
          type="tel"
          required
          autoComplete="tel"
          pattern="[0-9+ \-]{10,17}"
          title="Enter a phone number, for example 0300 1234567"
          placeholder="0300 1234567"
          className={FIELD}
        />
      </label>
      <label className="block space-y-1.5 font-bold">
        <span>Service</span>
        <select
          id="lead-service"
          defaultValue={service}
          className={FIELD}
        >
          {SERVICES.map((s) => (
            <option key={s.slug}>{s.name}</option>
          ))}
          {REPAIR_SERVICES.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </label>
      <label className="block space-y-1.5 font-bold">
        <span>Your area in Lahore</span>
        <input id="lead-area" required placeholder="e.g. Johar Town" className={FIELD} />
      </label>
      <button
        type="submit"
        className="btn-green w-full"
      >
        <MessageCircle className="w-5 h-5" /> Continue on WhatsApp
      </button>
    </form>
  );
};
