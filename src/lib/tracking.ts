import { TRACKING_CONFIG } from '@/data/trackingConfig';

// "lead_form_submit" rather than "form_submit": GA4 enhanced measurement sends
// its own "form_submit", which would count each lead twice.
export type LeadEvent = 'whatsapp_click' | 'call_click' | 'lead_form_submit';

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

export const trackLead = (event: LeadEvent, params: Record<string, string> = {}) => {
  const payload = { page_path: window.location.pathname, ...params };
  if (!TRACKING_CONFIG.gtmId && window.gtag) {
    window.gtag('event', event, payload);
    return;
  }
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event, ...payload });
};
