'use client';

import { useState } from 'react';
import { createWhatsAppLink } from '@/data/companyConfig';
import { trackLead } from '@/lib/tracking';

const FIELD = 'mt-1.5 w-full h-12 px-4 rounded-lg border border-white/35 bg-deep text-base font-normal text-white placeholder:text-white/60';
const PLACES = ['House', 'Apartment', 'Office', 'Shop', 'Other'];
const SERVICES_NEEDED = ['Sofa', 'Carpet', 'Deep cleaning', 'Mattress', 'Curtains', 'Other service'];

export const HeroQuoteForm = () => {
  const [sentUrl, setSentUrl] = useState<string | null>(null);

  // There is no server to store enquiries, so the form hands the details to WhatsApp.
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (key: string) => String(data.get(key) ?? '').trim();
    const services = data.getAll('services').join(', ');
    const lines = [
      ['Name', get('name')],
      ['Phone', get('phone')],
      ['Area', get('area')],
      ['Place', get('place')],
      ['Services', services],
      ['Details', get('details')],
    ].filter(([, value]) => value);
    const url = createWhatsAppLink(
      `Hi Zee Services! I would like a quote.\n\n${lines.map(([label, value]) => `${label}: ${value}`).join('\n')}`
    );
    trackLead('lead_form_submit', { service: services });
    window.open(url, '_blank', 'noopener');
    setSentUrl(url);
  };

  return (
    <form
      id="quote"
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/20 bg-[#0a1322]/95 p-5 sm:p-7 grid grid-cols-2 gap-x-4 gap-y-4 [color-scheme:dark]"
    >
      <h2 className="col-span-2 text-2xl">Get a custom quote</h2>
      <label className="col-span-2 sm:col-span-1 font-bold">
        Name
        <input name="name" required autoComplete="name" placeholder="Your name" className={FIELD} />
      </label>
      <label className="col-span-2 sm:col-span-1 font-bold">
        Phone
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
      <label className="font-bold">
        Area
        <input name="area" required placeholder="Johar Town" className={FIELD} />
      </label>
      <label className="font-bold">
        Place
        <select name="place" className={FIELD}>
          {PLACES.map((place) => (
            <option key={place}>{place}</option>
          ))}
        </select>
      </label>
      <fieldset className="col-span-2">
        <legend className="font-bold">Services needed</legend>
        <div className="mt-1 grid grid-cols-2">
          {SERVICES_NEEDED.map((name) => (
            <label key={name} className="flex items-center gap-2.5 py-2">
              <input type="checkbox" name="services" value={name} className="w-5 h-5 accent-parrot" />
              {name}
            </label>
          ))}
        </div>
      </fieldset>
      <label className="col-span-2 font-bold">
        Details (optional)
        <textarea name="details" rows={2} placeholder="Tell us about the job" className={`${FIELD} h-auto py-3`} />
      </label>
      <button type="submit" className="btn-green col-span-2">
        Get your quote on WhatsApp
      </button>
      {sentUrl && (
        <p role="status" className="col-span-2">
          Press Send in WhatsApp so we receive it. WhatsApp did not open?{' '}
          <a href={sentUrl} target="_blank" rel="noopener noreferrer" className="font-bold text-parrot underline underline-offset-4">
            Open it here
          </a>
        </p>
      )}
    </form>
  );
};
