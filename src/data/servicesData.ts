export interface ServiceItem {
  id: string;
  title: string;
  shortDescription: string;
  startingPrice: string;
  estimatedTime: string;
  popular?: boolean;
  features: string[];
  process: { title: string; desc: string }[];
  inclusions: string[];
  image: string;
  whatsappMessage: string;
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'sofa-cleaning',
    title: 'Sofa Cleaning Service',
    shortDescription: 'Deep shampooing, stain extraction, & germ-free sanitization for fabric and leather sofas.',
    startingPrice: 'Rs. 350 / seat',
    estimatedTime: '1.5 - 2 Hours',
    popular: true,
    features: [
      'High-Pressure Injection & Extraction',
      'Non-Toxic Stain & Spill Removal',
      '99.9% Bacteria & Dust Mite Sanitization',
      'Quick Dry Foam Technology (Dries in 2 hrs)'
    ],
    process: [
      { title: 'Dry Vacuuming', desc: 'Powerful industrial suction to pull loose dirt, hair, and crumbs.' },
      { title: 'Stain Treatment', desc: 'Specialized organic spot remover applied to tough grease & coffee stains.' },
      { title: 'Shampoo Spray & Scrub', desc: 'Gentle motorized brush application with germicidal shampoo.' },
      { title: 'Extraction & Drying', desc: 'High-power suction draws out dirty water and leaves sofa fresh & dry.' }
    ],
    inclusions: [
      'Seat cushions deep cleaning',
      'Backrest and side armrest sanitization',
      'Pillow & throw cushion steam refresh',
      'Deodorizing fragrance treatment'
    ],
    image: '/products/zee_sofa_wash.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! I am interested in Sofa Cleaning Service. Please share details and availability.'
  },
  {
    id: 'chair-cleaning',
    title: 'Chair Cleaning',
    shortDescription: 'Complete shampoo treatment for dining, office, ergonomic & recliner chairs.',
    startingPrice: 'Starts from Rs. 250 / chair',
    estimatedTime: '1 Hour',
    features: [
      'Office & Home Dining Chair Specialty',
      'Mesh & Leather Safe Chemicals',
      'Fast Turnaround for Bulk Office Cleaning',
      'Anti-Allergen Disinfection'
    ],
    process: [
      { title: 'Dust Removal', desc: 'Detailing edges and frame crevices with micro-brush vacuum.' },
      { title: 'Foam Application', desc: 'Applying active foam shampoo to loosen embedded oil and dirt.' },
      { title: 'Extraction & Wipe', desc: 'Sucking out moisture and wiping frame down with microfiber polish.' }
    ],
    inclusions: [
      'Seat fabric & backrest cleaning',
      'Armrest & lever sanitization',
      'Wheels & base frame dust removal',
      'Fabric protection spray'
    ],
    image: '/products/chair_before.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! I need Chair Cleaning service. Please provide a quote.'
  },
  {
    id: 'carpet-cleaning',
    title: 'Carpet Cleaning',
    shortDescription: 'Deep steam washing, dust-mite extraction, & spot treatment for rug and wall-to-wall carpets.',
    startingPrice: 'Rs. 25 / sq ft',
    estimatedTime: '2 - 3 Hours',
    popular: true,
    features: [
      'Deep Pile Rotary Scrubbing',
      'Pet Stain & Odor Neutralization',
      'Color Protection Guard',
      'Residential & Commercial Carpet Care'
    ],
    process: [
      { title: 'High-Power Vacuuming', desc: 'Pre-cleaning dust and dry grit extraction.' },
      { title: 'Pre-Conditioning Spray', desc: 'Loosens stubborn dirt & high-traffic pathway soils.' },
      { title: 'Rotary Shampoo Scrub', desc: 'Gentle mechanical agitation for thorough cleaning.' },
      { title: 'Hot Water Extraction', desc: 'Rinsing and pulling out 95% of moisture.' }
    ],
    inclusions: [
      'Full surface area deep wash',
      'Heavy traffic zone stain treatment',
      'Fringe detailing',
      'Fungal & mold preventative treatment'
    ],
    image: '/products/carpet_before.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! I want to get a quote for Carpet Cleaning.'
  },
  {
    id: 'curtain-cleaning',
    title: 'Curtain Cleaning',
    shortDescription: 'On-site steam cleaning & dry-wash for heavy drapes, sheer curtains, & blinds.',
    startingPrice: 'Rs. 900 / curtain',
    estimatedTime: '1 - 2 Hours',
    features: [
      'No Unhanging Required (In-Situ Steam)',
      'Delicate Fabric Safe (Silk, Velvet, Cotton)',
      'Wrinkle Reduction & Freshening',
      'Allergen & Dust Mite Elimination'
    ],
    process: [
      { title: 'HEPA Vacuuming', desc: 'Gently vacuuming top to bottom to extract dust particles.' },
      { title: 'High-Temp Steaming', desc: 'Sterilizing fibers and melting away odors with dry steam.' },
      { title: 'Pleat Shaping', desc: 'Hand-grooming pleats for a polished hanging appearance.' }
    ],
    inclusions: [
      'Both front and back fabric treatment',
      'Pelmet & valance dust removal',
      'Deodorizing botanical mist',
      'Crease smoothing'
    ],
    image: '/products/curtain_after.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! Please let me know more about your Curtain Cleaning service.'
  },
  {
    id: 'mattress-cleaning',
    title: 'Bed / Mattress Cleaning',
    shortDescription: 'Deep sanitization, bed bug extraction, & stain removal for king, queen, & single mattresses.',
    startingPrice: 'Rs. 1,500 (Single)',
    estimatedTime: '1 - 1.5 Hours',
    popular: true,
    features: [
      'UV-C Germicidal Sanitization',
      'Bed-Bug & Allergen Neutralizer',
      'Deep Sweat & Urine Stain Lightening',
      'Organic Hypoallergenic Chemicals'
    ],
    process: [
      { title: 'Vibratory HEPA Extraction', desc: 'Pulls dead skin, mites, and dust from deep inside memory foam/springs.' },
      { title: 'Enzyme Stain Wash', desc: 'Breaks down organic stains and yellowing spots.' },
      { title: 'Anti-Microbial Spray', desc: 'Protective shield against future bacteria growth.' }
    ],
    inclusions: [
      'Top and bottom side deep cleaning',
      'Side borders & stitching seam extraction',
      'Headboard fabric vacuuming',
      'Aromatherapy calming mist'
    ],
    image: '/products/mattress_after.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! I would like to book a Bed/Mattress Cleaning session.'
  },
  {
    id: 'plastic-water-tank-cleaning',
    title: 'Plastic Water Tank Cleaning',
    shortDescription: 'Mechanical sludge extraction, high-pressure washing & chlorine disinfection for overhead plastic tanks.',
    startingPrice: 'Rs. 2,000 / tank',
    estimatedTime: '1.5 Hours',
    popular: true,
    features: [
      '6-Stage Automated Tank Cleaning Process',
      'Sludge Pumping Equipment',
      'Food-Grade Safe Chlorination',
      'Zero Contamination Guarantee'
    ],
    process: [
      { title: 'Dewatering & Sludge Pump', desc: 'Pumping out dirty stagnant water and bottom mud.' },
      { title: 'High-Pressure Jet Wash', desc: 'Blasting wall algae, moss, and limescale deposits.' },
      { title: 'Vacuuming & Scrubbing', desc: 'Extracting loose debris and manual corner scrubbing.' },
      { title: 'UV/Chemical Sterilization', desc: 'Disinfecting tank interior to make water 100% safe.' }
    ],
    inclusions: [
      'Complete sludge & silt removal',
      'Inside wall & roof dome jet wash',
      'Outlet pipe Flushing',
      'Water clarity inspection'
    ],
    image: '/products/plastic_tank_before.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! I want to get my Plastic Water Tank cleaned. Please share availability.'
  },
  {
    id: 'cement-water-tank-cleaning',
    title: 'Cement Water Tank Cleaning',
    shortDescription: 'Heavy-duty sludge extraction, pressure jetting & anti-bacterial coating for underground cement tanks.',
    startingPrice: 'Rs. 3,500 / tank',
    estimatedTime: '2 - 3 Hours',
    features: [
      'Confined Space Trained Safety Staff',
      'High-Psi Industrial Jet Washers',
      'Underground Tank Sludge Vacuum',
      'Bacteria & Fungal Eradication'
    ],
    process: [
      { title: 'Sludge Extraction', desc: 'Submersible trash pump removes deep bottom mud.' },
      { title: 'Hard Scrape & Wire Brush', desc: 'Removing calcified mineral deposits and wall algae.' },
      { title: 'Rotary Jet Spray', desc: 'High-pressure wash to flush out fine particles.' },
      { title: 'Antibacterial Disinfection', desc: 'Food-grade sanitizing spray application.' }
    ],
    inclusions: [
      'Underground RCC tank deep scrubbing',
      'Manhole cover rim cleaning',
      'Stagnant water extraction',
      'Sanitizing certificate option'
    ],
    image: '/products/plastic_tank_before.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! Please quote for Cement Water Tank Cleaning service.'
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning (Home / Apartment)',
    shortDescription: 'Top-to-bottom thorough home sanitization including kitchens, washrooms, windows, floors & balconies.',
    startingPrice: 'Starts from Rs. 8,000',
    estimatedTime: '4 - 6 Hours',
    popular: true,
    features: [
      'Comprehensive Full Home Cleaning',
      'Kitchen Degreasing & Washroom Scrubbing',
      'Floor Single-Disc Buffer Polishing',
      'Window Glass & Track Detailing'
    ],
    process: [
      { title: 'Cobweb & Dusting', desc: 'Ceiling fans, light fixtures, vents, and walls cleared.' },
      { title: 'Kitchen & Appliance Deep Clean', desc: 'Degreasing cabinets, countertops, sink, exhaust fan.' },
      { title: 'Bathroom Sanitation', desc: 'Limescale removal, toilet bowl scrub, shower glass polish.' },
      { title: 'Floor Buffing & Mopping', desc: 'Machine floor scrubbing and anti-bacterial mop finish.' }
    ],
    inclusions: [
      'All bedrooms, living hall, & dining areas',
      'Kitchen cabinets inside & out',
      'Washroom tiles, fixtures & mirrors',
      'Balcony washing & glass panel wipe'
    ],
    image: '/products/deep_clean_before.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! I am interested in Home Deep Cleaning. Please get in touch.'
  },
  {
    id: 'car-detailing',
    title: 'Car Detailing (Interior & Exterior)',
    shortDescription: 'Doorstep interior foam wash, seat extraction, engine bay detailing & paint gloss restore.',
    startingPrice: 'Starts from Rs. 5,000',
    estimatedTime: '2 - 3 Hours',
    features: [
      'Doorstep Mobile Service',
      'Pricing varies based on vehicle model & size (Sedan / SUV / 7-Seater)',
      'Interior Seat & Carpet Steam Foam Extraction',
      'Dashboard & Plastic Conditioning',
      'Exterior Wash & Hydrophobic Wax'
    ],
    process: [
      { title: 'Interior Foam Wash', desc: 'Deep extraction for fabric/leather seats, roof lining, and mats.' },
      { title: 'AC Vent Steam Purge', desc: 'Eliminating mold and bad odor from vehicle air vents.' },
      { title: 'Exterior Polish & Wax', desc: 'Hand polish to remove swirl marks and enhance paint depth.' }
    ],
    inclusions: [
      'Seats & floor carpet extraction',
      'Trunk space cleaning',
      'Dashboard & door trim UV dress',
      'Tire shine & rim degrease'
    ],
    image: '/products/car_after.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! I need Car Detailing service for my vehicle. Please schedule.'
  },
  {
    id: 'commercial-deep-cleaning',
    title: 'Commercial Deep Cleaning',
    shortDescription: 'Customized deep cleaning for offices, corporate buildings, restaurants, schools & warehouses.',
    startingPrice: 'Custom Quote',
    estimatedTime: 'Flexible / Shift Based',
    features: [
      'Off-Hours & Weekend Schedules',
      'Large Crew Deployment',
      'Industrial Heavy Equipment',
      'Safety & Compliance Certified'
    ],
    process: [
      { title: 'Site Inspection & Scope', desc: 'Free site visit to analyze square footage & custom needs.' },
      { title: 'Workstation Sanitization', desc: 'Wiping down desks, monitors, chairs, and electronics.' },
      { title: 'Common Area Scrubbing', desc: 'Pantry, washrooms, lobby, conference rooms deep wash.' }
    ],
    inclusions: [
      'Workstations & office chair shampooing',
      'Glass partition & window cleaning',
      'Floor strip & machine wax polishing',
      'Restroom high-grade disinfection'
    ],
    image: '/products/commercial_before.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! We need Commercial Deep Cleaning for our office. Please contact us for a site visit.'
  },
  {
    id: 'solar-panel-cleaning',
    title: 'Solar Panel Cleaning',
    shortDescription: 'De-ionized pure water wash to eliminate dust layer & boost power output efficiency up to 30%.',
    startingPrice: 'Rs. 110 / panel',
    estimatedTime: '1 - 2 Hours',
    popular: true,
    features: [
      'De-Ionized Water Wash (No Spotting)',
      'Soft-Bristle Solar Brushes (Zero Scratches)',
      'Boosts System Yield by up to 30%',
      'Rooftop Certified Safety Harness Team'
    ],
    process: [
      { title: 'Pre-Inspection', desc: 'Checking panels for cracks, hotspots, and physical damage.' },
      { title: 'Demineralized Rinse', desc: 'Loosening baked-on dust without leaving mineral water spots.' },
      { title: 'Soft Brush Scrubbing', desc: 'Gently removing bird droppings, pollen, and hard soot.' }
    ],
    inclusions: [
      'All PV panel glass surfaces',
      'Frame edge grime removal',
      'Before & After power generation check',
      'Rooftop safety compliance'
    ],
    image: '/products/solar_before.jpg',
    whatsappMessage: 'Hi Zee Cleaning Services! I want to get my Solar Panels cleaned to improve output.'
  }
];

// "Sofa Cleaning Service" -> "Sofa Cleaning", "Deep Cleaning (Home / Apartment)" -> "Deep Cleaning"
export const shortName = (service: ServiceItem) =>
  service.title.replace(/\s*\(.*\)$/, '').replace(/ Service$/, '');

export const REPAIR_SERVICES = ['Pest Control', 'Electrician', 'Plumbing', 'Painting'];

export const FAQS = [
  {
    q: 'Which areas do you cover?',
    a: 'We work across Lahore. Send us your area on WhatsApp and we will confirm a time for you.',
  },
  {
    q: 'How much will it cost?',
    a: 'Sofa cleaning is Rs. 350 per seat, carpet cleaning is Rs. 25 per sq ft, and full home deep cleaning starts from Rs. 8,000. The final price can change with size, material and condition.',
  },
  {
    q: 'How do I book?',
    a: 'Send the service you need, your area and a few photos on WhatsApp, or call 0327 1770370.',
  },
  {
    q: 'What are your working hours?',
    a: 'We are open every day from 9 AM to 10 PM.',
  },
];
