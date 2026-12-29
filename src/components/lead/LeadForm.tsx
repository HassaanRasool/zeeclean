'use client';

import React, { useState } from 'react';
import { MessageCircle } from 'lucide-react';
import { createWhatsAppLink } from '@/data/companyConfig';
import { SERVICES } from '@/data/servicesData';
import { trackLead } from '@/lib/tracking';

const FIELD =
  'w-full px-4 py-3 rounded-xl border border-slate-300 bg-white text-base text-slate-900 focus:outline-none focus:border-teal-600';

export const LeadForm: React.FC<{ serviceId: string }> = ({ serviceId }) => {
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  // There is no server to store enquiries, so the form hands the details to WhatsApp.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const url = createWhatsAppLink(
      `Hi Zee Services! I want to book a service.\n\nService: ${get('service')}\nName: ${get('name')}\nPhone: ${get('phone')}\nArea: ${get('area')}`
    );
    trackLead('lead_form_submit', { service: get('service') });
    window.open(url, '_blank', 'noopener');
    setSentUrl(url);
  };

  if (sentUrl) {
    return (
      <div role="status" className="space-y-4 text-center">
        <h2 className="text-2xl font-extrabold text-slate-900">One last step</h2>
        <p className="text-slate-600">
          Press Send in WhatsApp so we receive your request. If WhatsApp did not open, use the button below.
        </p>
        <a
          href={sentUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
        >
          <MessageCircle className="w-5 h-5" /> Open WhatsApp
        </a>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <h2 className="text-2xl font-extrabold text-slate-900">Request a booking</h2>
      <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
        <span>Your name</span>
        <input name="name" required autoComplete="name" className={FIELD} />
      </label>
      <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
        <span>Phone number</span>
        <input
          name="phone"
          type="tel"
          required
          autoComplete="tel"
          pattern="[0-9+ \-]{10,17}"
          title="Enter a phone number, for example 0300 1234567"
          placeholder="0300 1234567"
          className={FIELD}
        />
      </label>
      <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
        <span>Service</span>
        <select
          name="service"
          defaultValue={SERVICES.find((s) => s.id === serviceId)?.title}
          className={FIELD}
        >
          {SERVICES.map((s) => (
            <option key={s.id}>{s.title}</option>
          ))}
        </select>
      </label>
      <label className="block space-y-1.5 text-sm font-semibold text-slate-700">
        <span>Your area in Lahore</span>
        <input name="area" required placeholder="e.g. Johar Town" className={FIELD} />
      </label>
      <button
        type="submit"
        className="w-full flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold"
      >
        <MessageCircle className="w-5 h-5" /> Continue on WhatsApp
      </button>
    </form>
  );
};
