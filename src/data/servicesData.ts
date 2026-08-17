export interface ServiceItem {
  id: string;
  title: string;
  category: 'upholstery' | 'tank' | 'deep-clean' | 'specialized';
  categoryLabel: string;
  shortDescription: string;
  fullDescription: string;
  iconName: string;
  startingPrice: string;
  estimatedTime: string;
  popular?: boolean;
  features: string[];
  process: { title: string; desc: string }[];
  inclusions: string[];
  beforeImage: string;
  afterImage: string;
  whatsappMessage: string;
}

export const CATEGORIES = [
  { id: 'all', label: 'All Services' },
  { id: 'upholstery', label: 'Upholstery & Furniture' },
  { id: 'tank', label: 'Water Tank Sanitation' },
  { id: 'deep-clean', label: 'Deep Home & Office' },
  { id: 'specialized', label: 'Outdoor & Detailing' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'sofa-cleaning',
    title: 'Sofa Cleaning Service',
    category: 'upholstery',
    categoryLabel: 'Upholstery & Furniture',
    shortDescription: 'Deep shampooing, stain extraction, & germ-free sanitization for fabric and leather sofas.',
    fullDescription: 'Our professional sofa cleaning service revives your living room furniture. Using high-powered hot water extraction and bio-degradable eco-friendly shampoos, we penetrate deep into fibers to remove dust mites, sweat stains, pet dander, and odors without damaging delicacy or fading fabric colors.',
    iconName: 'Sofa',
    startingPrice: 'Rs. 300 / seat',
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
    beforeImage: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! I am interested in Sofa Cleaning Service. Please share details and availability.'
  },
  {
    id: 'chair-cleaning',
    title: 'Chair Cleaning',
    category: 'upholstery',
    categoryLabel: 'Upholstery & Furniture',
    shortDescription: 'Complete shampoo treatment for dining, office, ergonomic & recliner chairs.',
    fullDescription: 'Keep your home dining sets and corporate office chairs spotless and germ-free. We remove accumulated grime, food spills, ink stains, and sweat buildup from fabric, mesh, and leather seating using micro-foam technology.',
    iconName: 'Armchair',
    startingPrice: 'Rs. 400 / chair',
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
    beforeImage: 'https://images.unsplash.com/photo-1580481072645-022f9a6d859b?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! I need Chair Cleaning service. Please provide a quote.'
  },
  {
    id: 'carpet-cleaning',
    title: 'Carpet Cleaning',
    category: 'upholstery',
    categoryLabel: 'Upholstery & Furniture',
    shortDescription: 'Deep steam washing, dust-mite extraction, & spot treatment for rug and wall-to-wall carpets.',
    fullDescription: 'Restore the plush feel, vibrant color, and hygienic purity of your rugs and carpets. Our heavy-duty rotary scrubbers and steam injection units remove deeply embedded mud, pet accidents, wine spills, and microscopic allergens.',
    iconName: 'Layers',
    startingPrice: 'Rs. 20 / sq ft',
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
    beforeImage: 'https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! I want to get a quote for Carpet Cleaning.'
  },
  {
    id: 'curtain-cleaning',
    title: 'Curtain Cleaning',
    category: 'upholstery',
    categoryLabel: 'Upholstery & Furniture',
    shortDescription: 'On-site steam cleaning & dry-wash for heavy drapes, sheer curtains, & blinds.',
    fullDescription: 'No need to unmount heavy rods or drapes! We offer convenient on-hanging curtain steam cleaning that removes airborne dust, smoke smell, pollen, and cobwebs, leaving your drapes crisp and wrinkle-free.',
    iconName: 'Blinds',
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
    beforeImage: 'https://images.unsplash.com/photo-1513694203232-719a280e022f?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1505691938895-1758d7feb511?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! Please let me know more about your Curtain Cleaning service.'
  },
  {
    id: 'mattress-cleaning',
    title: 'Bed / Mattress Cleaning',
    category: 'upholstery',
    categoryLabel: 'Upholstery & Furniture',
    shortDescription: 'Deep sanitization, bed bug extraction, & stain removal for king, queen, & single mattresses.',
    fullDescription: 'Sleep peacefully on a hygienic, sanitized mattress. We spend one-third of our lives in bed, accumulating dead skin cells, sweat, and dust mites. Our deep UV-C germicidal light and extraction process sanitizes your bed thoroughly.',
    iconName: 'Bed',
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
    beforeImage: 'https://images.unsplash.com/photo-1631049307264-da0ec9d70304?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1540518614846-7eded433c457?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! I would like to book a Bed/Mattress Cleaning session.'
  },
  {
    id: 'plastic-water-tank-cleaning',
    title: 'Plastic Water Tank Cleaning',
    category: 'tank',
    categoryLabel: 'Water Tank Sanitation',
    shortDescription: 'Mechanical sludge extraction, high-pressure washing & chlorine disinfection for overhead plastic tanks.',
    fullDescription: 'Clean water is vital for your family’s health. Overhead plastic tanks accumulate algae, silt, sludge, and toxic bacteria over time. We drain, scrub, pressure-wash, and chemically sterilize your plastic water storage tanks.',
    iconName: 'Droplets',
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
    beforeImage: 'https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! I want to get my Plastic Water Tank cleaned. Please share availability.'
  },
  {
    id: 'cement-water-tank-cleaning',
    title: 'Cement Water Tank Cleaning',
    category: 'tank',
    categoryLabel: 'Water Tank Sanitation',
    shortDescription: 'Heavy-duty sludge extraction, pressure jetting & anti-bacterial coating for underground cement tanks.',
    fullDescription: 'Underground cement RCC water reservoirs require specialized heavy-duty cleaning due to deep mud buildup, fungal spores, and seepage sediment. Our trained technicians enter with safety equipment to scour, jet, and sanitize cement tanks.',
    iconName: 'Container',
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
    beforeImage: 'https://images.unsplash.com/photo-1504307651254-35680f356dfd?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1621905251189-08b45d6a269e?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! Please quote for Cement Water Tank Cleaning service.'
  },
  {
    id: 'deep-cleaning',
    title: 'Deep Cleaning (Home / Apartment)',
    category: 'deep-clean',
    categoryLabel: 'Deep Home & Office',
    shortDescription: 'Top-to-bottom thorough home sanitization including kitchens, washrooms, windows, floors & balconies.',
    fullDescription: 'Transform your living space with our signature full-home deep cleaning service. Perfect for post-renovation, moving in/out, festival prep, or annual deep refresh. We scrub every nook, corner, light fixture, grease-laden stove, and tile grout line.',
    iconName: 'Sparkles',
    startingPrice: 'Rs. 8,000 (1 Bed Flat)',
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
      { title: 'Floor Buffing & Moppin', desc: 'Machine floor scrubbing and anti-bacterial mop finish.' }
    ],
    inclusions: [
      'All bedrooms, living hall, & dining areas',
      'Kitchen cabinets inside & out',
      'Washroom tiles, fixtures & mirrors',
      'Balcony washing & glass panel wipe'
    ],
    beforeImage: 'https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! I am interested in Home Deep Cleaning. Please get in touch.'
  },
  {
    id: 'car-detailing',
    title: 'Car Detailing (Interior & Exterior)',
    category: 'specialized',
    categoryLabel: 'Outdoor & Detailing',
    shortDescription: 'Doorstep interior foam wash, seat extraction, engine bay detailing & paint gloss restore.',
    fullDescription: 'Give your car that showroom shine right at your doorstep! Our mobile car detailing crew brings specialized foam washers, steam guns, seat extraction tools, and leather conditioners to rejuvenate your sedan, SUV, or luxury car.',
    iconName: 'Car',
    startingPrice: 'Rs. 3,500',
    estimatedTime: '2 - 3 Hours',
    features: [
      'Doorstep Mobile Service',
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
    beforeImage: 'https://images.unsplash.com/photo-1520340356584-f9917d1eea6f?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1607860108855-64acf2078ed9?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! I need Car Detailing service for my vehicle. Please schedule.'
  },
  {
    id: 'commercial-deep-cleaning',
    title: 'Commercial Deep Cleaning',
    category: 'deep-clean',
    categoryLabel: 'Deep Home & Office',
    shortDescription: 'Customized deep cleaning for offices, corporate buildings, restaurants, schools & warehouses.',
    fullDescription: 'Maintain a pristine, hygienic, and productive workplace for your employees and clients. We handle large scale commercial deep cleaning, high-traffic floor buffing, workstation sanitization, pantry cleaning, and glass facade maintenance.',
    iconName: 'Building2',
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
    beforeImage: 'https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1497215728101-856f4ea42174?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! We need Commercial Deep Cleaning for our office. Please contact us for a site visit.'
  },
  {
    id: 'solar-panel-cleaning',
    title: 'Solar Panel Cleaning',
    category: 'specialized',
    categoryLabel: 'Outdoor & Detailing',
    shortDescription: 'De-ionized pure water wash to eliminate dust layer & boost power output efficiency up to 30%.',
    fullDescription: 'Dust, bird droppings, and industrial smog form a film on rooftop solar panels that reduces your energy production by 20% to 35%! We use non-abrasive soft brushes and demineralized water jets to safely clean solar panels without scratching delicate PV glass.',
    iconName: 'Sun',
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
    beforeImage: 'https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&q=80&w=800',
    afterImage: 'https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=800',
    whatsappMessage: 'Hi Zee Cleaning Services! I want to get my Solar Panels cleaned to improve output.'
  }
];

export const TESTIMONIALS = [
  {
    id: 1,
    name: "Tariq Mahmood",
    role: "Homeowner",
    city: "DHA Phase 6",
    rating: 5,
    comment: "Zee Cleaning Services did an outstanding job on my 7-seater sofa and carpet! The 3-year-old stubborn coffee stain completely vanished. Quick drying, ultra polite crew!",
    serviceUsed: "Sofa & Carpet Cleaning",
    date: "3 days ago"
  },
  {
    id: 2,
    name: "Dr. Ayesha Malik",
    role: "Clinic Director",
    city: "Gulberg III",
    rating: 5,
    comment: "We booked plastic water tank cleaning and full clinic deep cleaning. Their pressurized equipment and germicidal sanitization gave us complete peace of mind. Highly recommended!",
    serviceUsed: "Water Tank & Deep Cleaning",
    date: "1 week ago"
  },
  {
    id: 3,
    name: "Shahid Khan",
    role: "IT Company Operations",
    city: "Bahria Town",
    rating: 5,
    comment: "They cleaned our 60 office chairs and solar panels over the weekend. Our solar efficiency jumped back up by 25% on Monday! Very professional commercial service.",
    serviceUsed: "Solar Panel & Commercial Cleaning",
    date: "2 weeks ago"
  },
  {
    id: 4,
    name: "Zainab Fatima",
    role: "Villa Resident",
    city: "Askari 11",
    rating: 5,
    comment: "Booked mattress sanitization and curtain steam cleaning before my baby arrived. Eco-friendly, chemical smell zero, and super polite team. The WhatsApp booking was effortless!",
    serviceUsed: "Bed/Mattress & Curtain Cleaning",
    date: "1 month ago"
  }
];

export const FAQS = [
  {
    q: "How fast can I get a cleaning appointment?",
    a: "We offer same-day and next-day service availability depending on your location. You can quickly send us a message on WhatsApp for instant slot confirmation within minutes!"
  },
  {
    q: "Are the cleaning chemicals safe for children and pets?",
    a: "Absolutely! We use 100% eco-friendly, non-toxic, anti-bacterial shampoos and food-grade sanitizing agents that are safe for infants, pets, and sensitive skin."
  },
  {
    q: "How long does sofa or carpet cleaning take to dry?",
    a: "Thanks to our high-powered 3-stage extraction moisture vacuum, your upholstery dries within 1.5 to 3 hours depending on room ventilation."
  },
  {
    q: "Why is water tank cleaning essential every 6 months?",
    a: "Overhead and underground water tanks gather silt, rust, algae, and disease-causing bacteria. Regular 6-month cleaning prevents skin allergies, waterborne illnesses, and bad odors in taps."
  },
  {
    q: "Does solar panel cleaning really increase electricity output?",
    a: "Yes! Dust, bird droppings, and environmental soot create a barrier on PV glass. Cleaning solar panels with our pure water brush system can boost power output by 20% to 35%."
  },
  {
    q: "How do I calculate the estimate or pay for services?",
    a: "You can use our interactive Instant Quote Calculator on this website to select your items. Submit it directly to WhatsApp for a fixed instant estimate. We accept Cash on Delivery and Bank Transfers."
  }
];

export const BEFORE_AFTER_ITEMS = [
  {
    title: "Sofa Shampoo Extraction",
    subtitle: "Removing 2 years of deep dirt, spills & oils",
    before: "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&q=80&w=800",
    category: "Sofa Cleaning"
  },
  {
    title: "Overhead Plastic Water Tank",
    subtitle: "Eliminating toxic algae sludge & mud",
    before: "https://images.unsplash.com/photo-1541888946425-d0fbb186a5b7?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&q=80&w=800",
    category: "Tank Cleaning"
  },
  {
    title: "Solar Panel Glass Wash",
    subtitle: "Restoring maximum solar energy efficiency",
    before: "https://images.unsplash.com/photo-1509391365360-2e959784a276?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1508873696983-2df515122519?auto=format&fit=crop&q=80&w=800",
    category: "Solar Panels"
  },
  {
    title: "Living Room Carpet Restoration",
    subtitle: "Lifting dust-mites, pet hair & ground grime",
    before: "https://images.unsplash.com/photo-1600121848594-d8644e57abab?auto=format&fit=crop&q=80&w=800",
    after: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&q=80&w=800",
    category: "Carpet Wash"
  }
];
