export const SITE_URL = "https://www.zeeservices.org";

export const COMPANY_CONFIG = {
  name: "Zee Cleaning Services",
  shortName: "Zee Services",
  logo: "/image.png",
  tagline: "Sparkling Clean Homes & Businesses with Eco-Friendly Care",
  phone: "+92 327 1770370",
  displayPhone: "+92 327 1770370",
  phoneHref: "tel:+923271770370",
  whatsappNumber: "923271770370",
  email: "zeeservices.pk@gmail.com",
  address: "House No. 152, C Block, Pak Arab Housing Society, Main Ferozepur Road, Lahore",
  operatingHours: "Mon - Sun: 9:00 AM - 10:00 PM",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    whatsapp: "https://wa.me/923271770370",
  },
};

export const createWhatsAppLink = (message: string) => {
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodedText}`;
};
