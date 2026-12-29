// Public tracking IDs (safe to commit). Tracking stays off until one is filled in.
// When a GTM container is set it is the only tag loaded, so GA4 must then be
// configured inside GTM. Otherwise the GA4 tag is loaded directly.
export const TRACKING_CONFIG: { gtmId: string; ga4Id: string } = {
  gtmId: "", // GTM-XXXXXXX
  ga4Id: "", // G-XXXXXXXXXX
};
