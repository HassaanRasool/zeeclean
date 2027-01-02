export const SITE_URL = 'https://www.zeeservices.org';

export const COMPANY_CONFIG = {
  name: 'Zee Services',
  logo: '/logo.png',
  tagline: 'Your Complete Home & Facility Services Partner',
  displayPhone: '0327 1770370',
  phoneHref: 'tel:+923271770370',
  whatsappNumber: '923271770370',
  email: 'zeeservices.pk@gmail.com',
  // Confirmed by the owner. Keep identical to the Google Business Profile.
  streetAddress: 'House No. 152 C, Pak Arab Housing Society, Main Ferozepur Road',
  address: 'House No. 152 C, Pak Arab Housing Society, Main Ferozepur Road, Lahore',
  hours: 'Bookings open 24 hours, every day',
};

/** Read from the main Google Business Profile on 2 January 2027. Update both numbers together. */
export const GOOGLE_RATING = { stars: '4.8', count: 37 };

export const WHATSAPP_URL = `https://wa.me/${COMPANY_CONFIG.whatsappNumber}`;

export const createWhatsAppLink = (message: string) => `${WHATSAPP_URL}?text=${encodeURIComponent(message)}`;
