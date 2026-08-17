export const COMPANY_CONFIG = {
  name: "Zee Cleaning Services",
  shortName: "Zee Services",
  logo: "/image.png",
  tagline: "Sparkling Clean Homes & Businesses with Eco-Friendly Care",
  phone: "+92 327 1770370",
  displayPhone: "+92 327 1770370",
  whatsappNumber: "923271770370",
  email: "info@zeecleaningservices.com",
  address: "House No. 152, C Block, Pak Arab Housing Society, Main Ferozepur Road, Lahore",
  operatingHours: "Mon - Sun: 8:00 AM - 9:00 PM",
  social: {
    facebook: "https://facebook.com",
    instagram: "https://instagram.com",
    whatsapp: "https://wa.me/923271770370",
  },
  stats: {
    satisfiedClients: "15,000+",
    servicesCompleted: "35,000+",
    experienceYears: "10+",
    rating: "4.9 / 5.0",
    activeStaff: "50+ Trained Technicians"
  }
};

export const createWhatsAppLink = (message: string) => {
  const encodedText = encodeURIComponent(message);
  return `https://wa.me/${COMPANY_CONFIG.whatsappNumber}?text=${encodedText}`;
};
