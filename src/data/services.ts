export interface Service {
  slug: string;
  name: string;
  /** Complete <title>, used as is. */
  title: string;
  description: string;
  /** "in Lahore" is highlighted where it appears. */
  h1: string;
  /** Only rates the owner has confirmed. */
  price?: string;
  /** One line for service cards that have no confirmed rate. */
  summary: string;
  intro: string;
  /** Services without a photo show their icon instead. */
  image?: string;
  alt?: string;
  /** Replaces "What is included" above the list. */
  includesTitle?: string;
  includes: string[];
  benefits: string[];
  process: [title: string, text: string][];
  sections: { heading: string; text: string }[];
  faqs: { q: string; a: string }[];
  related: string[];
  /** The owner has not confirmed the job list yet: kept out of search engines. */
  draft?: boolean;
}

const PRICE_NOTE = 'The final price can change with size, material and condition.';

/** Pages whose job lists are our first draft. Remove `draft` and fill in real prices once the owner confirms a list. */
const draft = (
  service: Pick<Service, 'slug' | 'name' | 'summary' | 'h1' | 'includesTitle' | 'intro' | 'image' | 'alt' | 'includes' | 'related'>
): Service => ({
  ...service,
  draft: true,
  title: `${service.h1} | Zee Services`,
  description: `${service.intro} Message Zee Services on WhatsApp, 9 AM to 10 PM.`,
  benefits: ['Price agreed before the work starts', 'One number for all your home and office services', 'Open daily, 9 AM to 10 PM'],
  process: [
    ['Send the details', 'Tell us what you need on WhatsApp, with photos and your area.'],
    ['Agree the price', 'We confirm the price, the day and the time.'],
    ['We do the work', 'The team comes at the agreed time.'],
    ['Check together', 'Look over the work with the team before they leave.'],
  ],
  sections: [
    { heading: 'What affects the price', text: 'The type and size of the work, your area and any material that is needed.' },
    { heading: 'Need something that is not listed?', text: 'Send us a photo or a voice note on WhatsApp and we will tell you if we can do it.' },
  ],
  faqs: [
    { q: 'How do I get a price?', a: 'Send the details and a few photos on WhatsApp, or fill in the form on this page.' },
    { q: 'Which areas do you cover?', a: 'We work across Lahore. Send us your area when you message.' },
  ],
});

export const SERVICES: Service[] = [
  {
    slug: 'home-cleaning',
    name: 'Home cleaning',
    title: 'House Cleaning Services in Lahore | Zee Services',
    description:
      'Need your house cleaned in Lahore? Tell us your home size and area on WhatsApp and get a clear quote from Zee Services. Open 9 AM to 10 PM.',
    h1: 'House Cleaning Services in Lahore',
    summary: 'Rooms, kitchen, washrooms and floors',
    intro: 'Get your house or apartment cleaned by a visiting team. Tell us how many rooms you have and we will quote for the whole job.',
    image: '/images/house-window-cleaning.jpg',
    alt: 'Cleaner in gloves and a mask wiping window shutters in a house',
    includes: [
      'Dusting of rooms, shelves and furniture surfaces',
      'Sweeping and mopping of floors',
      'Kitchen counters, sink and stove top',
      'Washroom basin, toilet, tiles and mirrors',
      'Balcony and entrance on request',
    ],
    benefits: [
      'Your weekend stays free',
      'One quote for the whole house',
      'Sofa, carpet and mattress cleaning can be added to the same visit',
    ],
    process: [
      ['Tell us about your home', 'Send the number of rooms, your area and any spots that need extra care.'],
      ['Get your quote', 'We confirm the price, the day and the time.'],
      ['We clean room by room', 'The team works from top to bottom, so dust from above is picked up with the floors.'],
      ['Check the work', 'Walk through the house with the team before they leave.'],
    ],
    sections: [
      {
        heading: 'Home cleaning or deep cleaning: which do you need?',
        text: 'Choose home cleaning when your house is in fair shape and needs a proper refresh. Choose deep cleaning when grease, limescale or dust has built up, or when you are moving in or out.',
      },
      {
        heading: 'What affects the price',
        text: 'The size of the house, the number of washrooms, how long it has been since the last clean, and any extras such as sofas or carpets.',
      },
    ],
    faqs: [
      { q: 'Do you clean apartments too?', a: 'Yes. We clean houses, portions and apartments. Send us the number of rooms and your area.' },
      { q: 'Do I need to be at home?', a: 'Someone should be there to open the house, show the team around and check the work at the end.' },
      { q: 'Can I add sofa or carpet cleaning?', a: 'Yes. Sofa cleaning is Rs. 350 per seat and carpet cleaning is Rs. 25 per sq ft. Mention it when you book.' },
    ],
    related: ['deep-cleaning', 'sofa-cleaning', 'mattress-cleaning'],
  },
  {
    slug: 'deep-cleaning',
    name: 'Deep cleaning',
    title: 'Deep Cleaning Services in Lahore | From Rs. 8,000',
    description:
      'Full home deep cleaning in Lahore from Rs. 8,000: kitchen, washrooms, floors, windows and fans. Send your home size on WhatsApp for a quote.',
    h1: 'Deep Cleaning Services in Lahore',
    price: 'From Rs. 8,000',
    summary: 'Kitchen, washrooms, floors, windows and fans',
    intro: 'A full clean of your house from ceiling fans to floor corners, including the greasy and scaled spots that daily cleaning leaves behind.',
    image: '/images/washroom-deep-cleaning.jpg',
    alt: 'Clean modern washroom with a glass shower and polished counter',
    includes: [
      'Ceiling fans, lights and cobwebs',
      'Bedrooms, lounge and dining area',
      'Kitchen cabinets, counters, sink and exhaust fan',
      'Washroom tiles, fittings and mirrors',
      'Windows, frames and tracks',
      'Floor scrubbing and mopping',
    ],
    benefits: [
      'Reaches the places that are skipped in daily cleaning',
      'Useful before Eid, a wedding at home or a new tenant',
      'The starting price is clear before you call',
    ],
    process: [
      ['Share your home size', 'Send the number of rooms and washrooms with a few photos.'],
      ['Agree the price', 'Prices start from Rs. 8,000 and depend on the size and condition.'],
      ['Clean from top to bottom', 'Fans and walls first, then kitchen and washrooms, and floors at the end.'],
      ['Final check', 'Walk through every room with the team and point out anything that needs another pass.'],
    ],
    sections: [
      {
        heading: 'Kitchen deep cleaning',
        text: 'We work on the grease around the stove, exhaust fan and cabinet doors, then clean the counters, tiles and sink. Emptying the cabinets before we arrive saves time.',
      },
      {
        heading: 'Washroom deep cleaning',
        text: 'Hard water leaves white scale on taps, glass and tiles. We scrub the fittings, toilet, basin, floor and wall tiles, and wipe the mirrors.',
      },
      {
        heading: 'Moving in or finished construction?',
        text: 'Empty houses are easier to clean fully. Tell us if there is paint, cement or heavy dust, because that needs more time and affects the quote.',
      },
    ],
    faqs: [
      { q: 'How much does deep cleaning cost in Lahore?', a: `Our deep cleaning starts from Rs. 8,000. ${PRICE_NOTE}` },
      { q: 'How should I prepare my home?', a: 'Put away cash, jewellery and breakable items, and clear the kitchen counters if you can.' },
      { q: 'Are sofas and carpets included?', a: 'They are separate services with their own rates, and you can add them to the same visit.' },
    ],
    related: ['home-cleaning', 'sofa-cleaning', 'carpet-cleaning', 'commercial-cleaning'],
  },
  {
    slug: 'sofa-cleaning',
    name: 'Sofa cleaning',
    title: 'Sofa Cleaning Services in Lahore | Rs. 350 Per Seat',
    description:
      'Sofa cleaning at your home in Lahore for Rs. 350 per seat. Fabric and leather sofas. Send a photo on WhatsApp and book Zee Services today.',
    h1: 'Sofa Cleaning Services in Lahore',
    price: 'Rs. 350 per seat',
    summary: 'Fabric and leather sofas',
    intro: 'We shampoo, scrub and vacuum your sofa at your home, so you do not have to move it anywhere.',
    image: '/images/green-sofa-living-room.jpg',
    alt: 'Clean green velvet sofa in a bright living room',
    includes: ['Seats and seat cushions', 'Backrest and armrests', 'Front, sides and corners', 'Loose cushions that belong to the sofa'],
    benefits: [
      'Priced per seat, so you can work out the total yourself',
      'Done at your home',
      'Stains are looked at before we start, so you know what to expect',
    ],
    process: [
      ['Vacuum', 'Loose dust, hair and crumbs come out first.'],
      ['Treat the stains', 'Marks and oily spots are treated before washing.'],
      ['Shampoo and scrub', 'We spray the shampoo and work it in with a brush machine.'],
      ['Extract', 'The vacuum pulls out the dirty water, and the sofa is left to air dry.'],
    ],
    sections: [
      {
        heading: 'Sofa cleaning price: Rs. 350 per seat',
        text: `A 5-seater comes to Rs. 1,750 and a 7-seater to Rs. 2,450 at this rate. ${PRICE_NOTE}`,
      },
      {
        heading: 'Fabric and leather sofas',
        text: 'Fabric sofas can be shampooed. Leather needs gentler cleaning with much less water. Send a photo and tell us the material so the team comes prepared.',
      },
      {
        heading: 'Before our team arrives',
        text: 'Remove items from the sofa, keep a power socket free nearby and leave some space around it.',
      },
    ],
    faqs: [
      { q: 'How long does the sofa take to dry?', a: 'It depends on the fabric, the weather and the airflow in the room. Keep a fan on and avoid sitting on it until it feels dry.' },
      { q: 'Will every stain come out?', a: 'Many marks lift or fade, but old dye, ink and burn marks may not. Send a photo and we will tell you honestly.' },
      { q: 'Do you also clean dining chairs?', a: 'Yes. Send us the number of chairs and a photo for a price.' },
    ],
    related: ['carpet-cleaning', 'chair-cleaning', 'mattress-cleaning', 'curtain-cleaning'],
  },
  {
    slug: 'carpet-cleaning',
    name: 'Carpet cleaning',
    title: 'Carpet Cleaning in Lahore | Rs. 25 Per Sq Ft',
    description:
      'Carpet and rug cleaning at your home or office in Lahore for Rs. 25 per sq ft. Send the carpet size on WhatsApp and get your total price.',
    h1: 'Carpet Cleaning in Lahore',
    price: 'Rs. 25 per sq ft',
    summary: 'Rugs, wall-to-wall and office carpets',
    intro: 'Carpets hold dust long after you sweep them. We vacuum, shampoo and extract the dirt at your home or office.',
    image: '/images/living-room-carpet-cleaning.jpg',
    alt: 'Living room with grey sofas and a light carpet',
    includes: ['Full surface vacuuming', 'Treatment of visible spots', 'Shampoo and scrubbing', 'Extraction of dirty water', 'Edges and corners'],
    benefits: ['Simple rate by size', 'No need to roll up and carry a heavy carpet', 'Homes and offices both covered'],
    process: [
      ['Vacuum', 'Dry dust and grit are removed first.'],
      ['Treat the spots', 'Stained and high-traffic areas get attention before the wash.'],
      ['Shampoo and scrub', 'The carpet is shampooed and scrubbed across the full surface.'],
      ['Extract', 'We pull out the dirty water, and the carpet is left to air dry.'],
    ],
    sections: [
      {
        heading: 'Carpet cleaning price: Rs. 25 per sq ft',
        text: `Multiply length by width in feet. A 10 x 12 ft carpet is 120 sq ft, which comes to Rs. 3,000. ${PRICE_NOTE}`,
      },
      {
        heading: 'Rugs, wall-to-wall and office carpets',
        text: 'Tell us which type you have. For handmade, silk or very old rugs, send a clear photo first, because some need special care.',
      },
    ],
    faqs: [
      { q: 'How do I measure my carpet?', a: 'Measure the length and width in feet and multiply them. A rough size is enough for a first quote.' },
      { q: 'How long until I can use the room?', a: 'Drying time depends on carpet thickness and airflow. Keep fans on and avoid walking on it with shoes until it is dry.' },
      { q: 'Do you clean office carpets?', a: 'Yes. Share the total area and a time that suits your office.' },
    ],
    related: ['sofa-cleaning', 'deep-cleaning', 'commercial-cleaning'],
  },
  {
    slug: 'chair-cleaning',
    name: 'Chair cleaning',
    title: 'Chair Cleaning in Lahore: Office & Dining | Zee Services',
    description:
      'Office, dining and recliner chair cleaning at your place in Lahore. Send photos and the number of chairs on WhatsApp for a quote.',
    h1: 'Office and Dining Chair Cleaning in Lahore',
    summary: 'Office, dining and recliner chairs',
    intro: 'Dining chairs collect food marks and office chairs collect sweat and dust. We clean them at your place, one chair or a full office.',
    image: '/images/armchair-cleaning.jpg',
    alt: 'Yellow fabric armchair in a bright living room',
    includes: ['Seat and backrest', 'Armrests', 'Frame and legs', 'Wheels and base of office chairs'],
    benefits: ['Useful for offices with many chairs', 'Can be done along with sofas', 'Quote by number of chairs'],
    process: [
      ['Remove the dust', 'We vacuum the seat, edges and joints.'],
      ['Shampoo', 'Fabric seats are shampooed and scrubbed by hand or machine.'],
      ['Extract and wipe', 'Dirty water is extracted and the frame is wiped down.'],
    ],
    sections: [
      {
        heading: 'Chairs we clean',
        text: 'Dining chairs, office chairs, recliners, visitor chairs and fabric stools. For mesh or leather chairs, send a photo so we use the right method.',
      },
    ],
    faqs: [
      { q: 'Is there a minimum number of chairs?', a: 'Send us the number and your area on WhatsApp and we will confirm.' },
      { q: 'Can you clean office chairs in the evening?', a: 'We work until 10 PM every day, so evening slots can be arranged.' },
    ],
    related: ['sofa-cleaning', 'commercial-cleaning'],
  },
  {
    slug: 'mattress-cleaning',
    name: 'Mattress cleaning',
    title: 'Mattress Cleaning in Lahore at Home | Zee Services',
    description:
      'Mattress and bed cleaning at your home in Lahore for dust, sweat marks and stains. Send a photo and the size on WhatsApp for a quick quote.',
    h1: 'Mattress Cleaning in Lahore',
    summary: 'Single, double and king size',
    intro: 'Sweat, dust and spills settle inside a mattress over time. We clean it in your bedroom, along with the bed frame and headboard if you need.',
    image: '/images/bedroom-mattress-cleaning.jpg',
    alt: 'Bedroom with a neatly made double bed',
    includes: ['Vacuuming of the top and sides', 'Treatment of visible stains', 'Surface shampoo and extraction', 'Seams and edges', 'Fabric headboard on request'],
    benefits: ['A fresher bed without buying a new mattress', 'Cleaned in your own room', 'Can be combined with sofa and curtain cleaning'],
    process: [
      ['Vacuum', 'Dust and hair are removed from the surface, seams and sides.'],
      ['Treat the stains', 'We treat sweat marks and spills before washing.'],
      ['Clean and extract', 'We use as little water as the job allows and extract it straight away.'],
      ['Air dry', 'Leave the mattress uncovered with a fan on until it is fully dry.'],
    ],
    sections: [
      {
        heading: 'Stains, dust and smells',
        text: 'Fresh stains are easier than old ones. Tell us what caused the mark and how old it is, and we will tell you what result to expect.',
      },
      {
        heading: 'Single, double and king sizes',
        text: 'The price depends on the size and condition. Send the size and one photo for a quote.',
      },
    ],
    faqs: [
      { q: 'When can I sleep on it again?', a: 'Once it is fully dry. Booking a morning slot gives it the whole day to dry.' },
      { q: 'Does mattress cleaning remove bed bugs?', a: 'Cleaning alone is not a bed bug treatment. If you see bugs or bites, tell us first so we can guide you.' },
    ],
    related: ['sofa-cleaning', 'curtain-cleaning', 'home-cleaning'],
  },
  {
    slug: 'curtain-cleaning',
    name: 'Curtain cleaning',
    title: 'Curtain Cleaning in Lahore | Zee Services',
    description:
      'Curtain and blind cleaning in Lahore for homes and offices. Send photos and the number of curtains on WhatsApp to get a price from Zee Services.',
    h1: 'Curtain Cleaning in Lahore',
    summary: 'Curtains, drapes and blinds',
    intro: 'Lahore dust settles on curtains quickly. We clean curtains and blinds for homes and offices, with the method chosen for your fabric.',
    image: '/images/living-room-curtain-cleaning.jpg',
    alt: 'Living room with blue curtains on both windows',
    includes: ['Dust removal from both sides', 'Attention to marks near the hem', 'Cleaning suited to the fabric', 'Curtain rail and pelmet dusting'],
    benefits: ['Brightens a room without new curtains', 'Good to do together with sofas', 'Homes and offices'],
    process: [
      ['Check the fabric', 'We look at the material, lining and any marks.'],
      ['Remove the dust', 'Curtains are vacuumed from top to bottom.'],
      ['Clean', 'We clean the fabric with a method that suits it, then straighten the pleats.'],
    ],
    sections: [
      {
        heading: 'Curtain types we clean',
        text: 'Cotton, polyester, velvet and sheer curtains, and most window blinds. Silk and embroidered curtains need care, so please send a photo first.',
      },
    ],
    faqs: [
      { q: 'What do you need for a quote?', a: 'The number of curtains, their rough height and a photo of the fabric.' },
      { q: 'Can curtains shrink?', a: 'Some fabrics can shrink with water. That is why we check the material before we choose the method.' },
    ],
    related: ['sofa-cleaning', 'mattress-cleaning', 'deep-cleaning'],
  },
  {
    slug: 'commercial-cleaning',
    name: 'Commercial cleaning',
    title: 'Commercial & Office Cleaning Services Lahore',
    description:
      'Office and commercial cleaning in Lahore for offices, shops, schools and restaurants. Share your location and size on WhatsApp for a custom quote.',
    h1: 'Commercial and Office Cleaning Services in Lahore',
    summary: 'Offices, shops, schools and restaurants',
    intro: 'We clean workplaces around your working hours. Tell us the size of your site and what matters most, and we will prepare a quote.',
    image: '/images/office-commercial-cleaning.jpg',
    alt: 'Large clean office floor with glass partitions',
    includes: ['Desks, workstations and meeting rooms', 'Reception and common areas', 'Washrooms and pantry', 'Glass partitions and inside windows', 'Floors, carpets and office chairs'],
    benefits: ['Timing arranged around your team', 'One contact for cleaning, carpets and chairs', 'Quote based on your actual site'],
    process: [
      ['Share your site details', 'Send the location, approximate area and type of business.'],
      ['Agree the scope', 'We list the areas to be cleaned and the timing.'],
      ['Receive your quote', 'The price covers the agreed scope.'],
      ['We clean', 'The team follows the list and checks it with your contact person.'],
    ],
    sections: [
      { heading: 'Places we clean', text: 'Offices, shops, schools, restaurants and residential building common areas.' },
      {
        heading: 'Office cleaning',
        text: 'Most offices need regular floors, washrooms and pantry cleaning, and a deeper clean of carpets and chairs from time to time. Tell us how often you need us.',
      },
      {
        heading: 'How we prepare your quote',
        text: 'We look at the floor area, the number of washrooms, the condition and the timing. Photos or a short video help.',
      },
    ],
    faqs: [
      { q: 'Can you clean after office hours?', a: 'We are open until 10 PM every day, so evenings and weekends can be arranged.' },
      { q: 'Do you clean carpets and chairs as well?', a: 'Yes. Carpet cleaning is Rs. 25 per sq ft. Chairs are quoted by number.' },
    ],
    related: ['carpet-cleaning', 'chair-cleaning', 'deep-cleaning'],
  },
  {
    slug: 'water-tank-cleaning',
    name: 'Water tank cleaning',
    title: 'Water Tank Cleaning Services in Lahore | Zee Services',
    description:
      'Plastic and cement water tank cleaning in Lahore for homes and offices. Send the tank type and size on WhatsApp for a quote from Zee Services.',
    h1: 'Water Tank Cleaning Services in Lahore',
    summary: 'Plastic and cement tanks',
    intro: 'Mud and algae collect at the bottom of water tanks. We empty, scrub and rinse the tank so it is ready to refill.',
    image: '/images/clean-water-tap.jpg',
    alt: 'Clean water running from a kitchen tap',
    includes: ['Draining of remaining water', 'Removal of mud and sludge', 'Scrubbing of walls and floor', 'Rinsing and disinfection', 'Cleaning around the lid'],
    benefits: ['Cleaner water at your taps', 'Overhead and underground tanks', 'Homes and offices'],
    process: [
      ['Empty the tank', 'The remaining water and mud are taken out.'],
      ['Scrub', 'Walls, floor and corners are scrubbed to remove algae and scale.'],
      ['Rinse and disinfect', 'We rinse the tank, disinfect it and rinse again.'],
      ['Refill', 'You refill the tank once the work is checked.'],
    ],
    sections: [
      { heading: 'Plastic water tanks', text: 'Overhead plastic tanks are usually quicker to clean. Send the size in litres or gallons, and tell us which floor it is on.' },
      { heading: 'Cement and underground tanks', text: 'These hold more mud and take longer. Send the rough length, width and depth with a photo of the opening.' },
      { heading: 'How often to clean your tank', text: 'Every six months is a sensible habit for most homes. Clean it sooner if you notice mud, smell or a change in colour.' },
    ],
    faqs: [
      { q: 'Should I empty the tank first?', a: 'Turn off the motor and use up as much water as you can. It saves both water and time.' },
      { q: 'How is the price decided?', a: 'By the type, size and condition of the tank, and how easy it is to reach.' },
    ],
    related: ['deep-cleaning', 'solar-panel-cleaning', 'home-cleaning'],
  },
  {
    slug: 'solar-panel-cleaning',
    name: 'Solar panel cleaning',
    title: 'Solar Panel Cleaning in Lahore | Zee Services',
    description:
      'Solar panel cleaning for homes and offices in Lahore. Tell us the number of panels and your area on WhatsApp for a quote from Zee Services.',
    h1: 'Solar Panel Cleaning in Lahore',
    summary: 'Homes and offices',
    intro: 'Dust and bird droppings block sunlight from your panels. We wash them with soft brushes and water.',
    image: '/images/solar-panel-cleaning.jpg',
    alt: 'Rows of solar panels under a blue sky',
    includes: ['Rinsing off loose dust', 'Soft brushing of the glass', 'Removal of bird droppings', 'Wiping of panel frames'],
    benefits: ['Clean glass lets more light reach the cells', 'You stay off the roof', 'Quote by number of panels'],
    process: [
      ['Look over the panels', 'We check for cracks or loose parts before using water.'],
      ['Rinse', 'Loose dust is rinsed off so it does not scratch the glass.'],
      ['Brush and rinse', 'We loosen dirt with a soft brush and rinse again.'],
    ],
    sections: [
      {
        heading: 'How often to clean solar panels',
        text: 'It depends on dust, trees and birds around your house. Look at the panels every month and book a clean when you see a visible layer.',
      },
    ],
    faqs: [
      { q: 'What do you need to give a price?', a: 'The number of panels, your area and which floor the roof is on.' },
      { q: 'Is water needed on the roof?', a: 'Yes, please keep a water connection available close to the panels.' },
    ],
    related: ['water-tank-cleaning', 'commercial-cleaning'],
  },
  {
    slug: 'car-detailing',
    name: 'Car detailing',
    title: 'Car Detailing in Lahore at Your Home | Zee Services',
    description:
      'Interior and exterior car detailing at your home in Lahore. Send your car model on WhatsApp for a price from Zee Services. Open 9 AM to 10 PM.',
    h1: 'Car Detailing in Lahore',
    summary: 'Interior and exterior, at your home',
    intro: 'Get your car cleaned inside and out in your own driveway.',
    image: '/images/car-washing-detailing.jpg',
    alt: 'Black car covered in foam being washed by hand',
    includes: ['Seats and floor carpets', 'Dashboard and door panels', 'Boot space', 'Exterior wash and hand finish', 'Tyres and rims'],
    benefits: ['No waiting at a service station', 'Interior and exterior in one visit', 'Priced for your car size'],
    process: [
      ['Vacuum the interior', 'Seats, mats and boot are vacuumed.'],
      ['Clean the interior', 'Seats and carpets are shampooed and the panels are wiped.'],
      ['Wash the exterior', 'The body, tyres and rims are washed and dried by hand.'],
    ],
    sections: [
      { heading: 'Interior detailing', text: 'Fabric seats can be shampooed. Tell us if your car has leather seats or a specific stain.' },
      { heading: 'Exterior detailing', text: 'We wash and dry the car by hand. Deep scratches and dents need a paint workshop.' },
      { heading: 'Price by car size', text: 'A small hatchback takes less time than an SUV or 7-seater. Send your car model for a price.' },
    ],
    faqs: [
      { q: 'What do you need at my home?', a: 'A parking space, a water connection and a power socket.' },
      { q: 'Can I book only the interior?', a: 'Tell us what you need on WhatsApp and we will quote for that.' },
    ],
    related: ['sofa-cleaning', 'carpet-cleaning'],
  },
  draft({
    slug: 'chandelier-cleaning',
    name: 'Chandelier cleaning',
    summary: 'Crystal, glass and metal chandeliers',
    h1: 'Chandelier Cleaning in Lahore',
    includesTitle: 'Our chandelier cleaning services',
    intro: 'We clean chandeliers and hanging lights at your home, hall or office, piece by piece.',
    includes: ['Crystal chandeliers', 'Glass and metal chandeliers', 'Hanging lights and lamps', 'Chandeliers in high ceilings and stairways', 'Crystals wiped or washed piece by piece', 'Frame, arms and bulb holders'],
    related: ['deep-cleaning', 'home-cleaning', 'commercial-cleaning'],
  }),
  draft({
    slug: 'laundry',
    name: 'Laundry and fabric care',
    summary: 'Clothes, bedding and curtains',
    h1: 'Laundry Services in Lahore',
    includesTitle: 'Our laundry services',
    intro: 'Get your clothes and household fabrics washed and pressed.',
    includes: ['Wash and fold', 'Wash and iron', 'Ironing only', 'Dry cleaning', 'Blankets and quilts', 'Bed sheets and towels', 'Curtains'],
    related: ['curtain-cleaning', 'mattress-cleaning', 'home-cleaning'],
  }),
  draft({
    slug: 'electrician',
    name: 'Electrician',
    summary: 'Fans, lights, switches and wiring',
    h1: 'Electrician in Lahore',
    includesTitle: 'Our electrician services',
    intro: 'Get fans, lights, switches and wiring looked at in your home or office. Send a photo and we will tell you the price before the visit.',
    image: '/images/electrician-home-maintenance.jpg',
    alt: 'Electrician working on a home electrical fitting',
    includes: ['Ceiling fan and exhaust fan fitting and repair', 'Lights and chandelier fitting', 'Switches, sockets and boards', 'Breakers and distribution boxes', 'New wiring and new points', 'Short circuit and fault finding', 'UPS and battery connection', 'Water motor connection'],
    related: ['plumber', 'ac-maintenance', 'handyman'],
  }),
  draft({
    slug: 'plumber',
    name: 'Plumbing',
    summary: 'Leaks, taps, washrooms and water lines',
    h1: 'Plumber in Lahore',
    includesTitle: 'Our plumbing services',
    intro: 'Get leaks, blocked drains and washroom fittings fixed in your home or office.',
    includes: ['Water leak repair', 'Taps, mixers and showers', 'Wash basin and sink fitting', 'Toilet and flush tank repair', 'Blocked drains and sewer lines', 'Water pipe repair and new lines', 'Water motor fitting', 'Geyser water connection'],
    related: ['electrician', 'water-tank-cleaning', 'handyman'],
  }),
  draft({
    slug: 'ac-maintenance',
    name: 'AC service and repair',
    summary: 'Servicing, gas, repair and fitting',
    h1: 'AC Service and Repair in Lahore',
    includesTitle: 'Our AC services',
    intro: 'Get your AC serviced, repaired or moved to a new place.',
    includes: ['General AC service and wash', 'Indoor and outdoor unit cleaning', 'Gas check and refill', 'Cooling problems', 'Water leaking from the indoor unit', 'New AC installation', 'Removing and shifting an AC'],
    related: ['electrician', 'appliance-repair', 'handyman'],
  }),
  draft({
    slug: 'appliance-repair',
    name: 'Appliance installation and repair',
    summary: 'Fridge, washing machine, geyser and more',
    h1: 'Home Appliance Repair in Lahore',
    includesTitle: 'Our appliance services',
    intro: 'Tell us the appliance, the brand and the problem, and we will tell you what can be done.',
    includes: ['Refrigerator and freezer', 'Washing machine and dryer', 'Microwave oven', 'Geyser', 'Stove and cooking range', 'Water dispenser', 'New appliance installation'],
    related: ['ac-maintenance', 'electrician', 'plumber'],
  }),
  draft({
    slug: 'handyman',
    name: 'Handyman',
    summary: 'Small jobs around the house',
    h1: 'Handyman Services in Lahore',
    includesTitle: 'Our handyman services',
    intro: 'One visit for the small jobs that have been waiting around your house.',
    includes: ['Curtain rods and blinds', 'Shelves, frames and mirrors', 'TV wall mounting', 'Door locks and handles', 'Furniture assembly', 'Drilling and small repairs'],
    related: ['electrician', 'plumber', 'painting'],
  }),
  draft({
    slug: 'painting',
    name: 'Painting',
    summary: 'Walls, ceilings, doors and grills',
    h1: 'House Painting Services in Lahore',
    includesTitle: 'Our painting services',
    intro: 'Get one room, the whole house or your office painted.',
    includes: ['Interior walls and ceilings', 'Exterior walls', 'Doors, windows and grills', 'Wall putty and crack filling', 'Seepage and damp wall treatment', 'Wallpaper and decorative walls', 'Office and shop painting'],
    related: ['construction-renovation', 'interior-design', 'handyman'],
  }),
  draft({
    slug: 'construction-renovation',
    name: 'Construction and renovation',
    summary: 'New work, repairs and remodelling',
    h1: 'Construction and Renovation in Lahore',
    includesTitle: 'Our construction services',
    intro: 'From a washroom upgrade to a new floor, tell us what you want to build or change.',
    includes: ['House construction', 'House and portion renovation', 'Kitchen renovation', 'Washroom renovation', 'Tiles, marble and flooring', 'Plaster and brickwork', 'False ceiling', 'Roof repair and waterproofing'],
    related: ['painting', 'interior-design', 'glass-aluminium'],
  }),
  draft({
    slug: 'interior-design',
    name: 'Interior design',
    summary: 'Homes, offices and shops',
    h1: 'Interior Design in Lahore',
    includesTitle: 'Our interior design services',
    intro: 'Plan a room, a full house or your office before the work starts.',
    includes: ['Living rooms and bedrooms', 'Kitchens and wardrobes', 'Offices and shops', 'Ceiling and lighting design', 'Wall panels and wallpaper', 'Curtains and blinds', 'Furniture selection'],
    related: ['painting', 'construction-renovation', 'glass-aluminium'],
  }),
  draft({
    slug: 'glass-aluminium',
    name: 'Glass, aluminium and fabrication',
    summary: 'Windows, doors, cabins and steel work',
    h1: 'Glass and Aluminium Work in Lahore',
    includesTitle: 'Our glass, aluminium and steel services',
    intro: 'Get windows, cabins, railings and steel work made and fitted to size.',
    includes: ['Aluminium windows and doors', 'Glass doors and partitions', 'Shower cabins', 'Office cabins', 'Glass and steel railings', 'Gates and grills', 'Sheds and steel work'],
    related: ['construction-renovation', 'interior-design', 'painting'],
  }),
  draft({
    slug: 'gardening',
    name: 'Gardening and landscaping',
    summary: 'Lawns, plants and garden care',
    h1: 'Gardening Services in Lahore',
    includesTitle: 'Our gardening services',
    intro: 'Regular care for your lawn, or a new look for the whole garden.',
    includes: ['Grass cutting', 'Plant and hedge trimming', 'New plants and grass', 'Fertiliser and plant care', 'Garden cleaning', 'Garden design', 'Monthly gardener visits'],
    related: ['home-cleaning', 'commercial-cleaning', 'pest-control'],
  }),
  draft({
    slug: 'solar-installation',
    name: 'Solar system installation',
    summary: 'Homes, offices and shops',
    h1: 'Solar System Installation in Lahore',
    includesTitle: 'Our solar services',
    intro: 'Send your electricity bill and a photo of your roof to start with a quote.',
    includes: ['Site visit and system size', 'Solar panel installation', 'Inverter installation', 'Battery installation', 'Panel stands and wiring', 'System checks and repair', 'Solar panel cleaning'],
    related: ['solar-panel-cleaning', 'electrician', 'security-smart-home'],
  }),
  draft({
    slug: 'security-smart-home',
    name: 'Security and smart home',
    summary: 'Cameras, locks and alarms',
    h1: 'CCTV and Smart Home Services in Lahore',
    includesTitle: 'Our security and smart home services',
    intro: 'Get cameras, locks and smart devices fitted in your home, shop or office.',
    includes: ['CCTV camera installation', 'Camera repair and maintenance', 'Mobile viewing setup', 'Smart door locks', 'Video doorbells and intercoms', 'Alarm systems', 'Smart lights and switches'],
    related: ['electrician', 'solar-installation', 'handyman'],
  }),
  draft({
    slug: 'pest-control',
    name: 'Pest control',
    summary: 'Cockroaches, termites, rats and more',
    h1: 'Pest Control in Lahore',
    includesTitle: 'Our pest control services',
    intro: 'Tell us which pest you see and where, and we will tell you the treatment and the price.',
    includes: ['Cockroach treatment', 'Termite (deemak) treatment', 'Rat and mouse control', 'Ant treatment', 'Mosquito and fly spray', 'Lizard control', 'Homes, offices and restaurants'],
    related: ['bed-bugs-treatment', 'deep-cleaning', 'mattress-cleaning'],
  }),
  draft({
    slug: 'bed-bugs-treatment',
    name: 'Bed bugs treatment',
    summary: 'Beds, mattresses, sofas and rooms',
    h1: 'Bed Bugs Treatment in Lahore',
    includesTitle: 'Our bed bugs (khatmal) services',
    intro: 'Get bed bugs treated in the bed, the mattress and the places they hide around it.',
    includes: ['Inspection of the room', 'Beds and mattresses', 'Sofas and chairs', 'Cupboards and wall cracks', 'Carpets and curtains', 'Follow-up visit if needed'],
    related: ['pest-control', 'mattress-cleaning', 'sofa-cleaning'],
  }),
  draft({
    slug: 'facility-management',
    name: 'Facility and property management',
    summary: 'Offices, buildings and rented homes',
    h1: 'Facility Management in Lahore',
    includesTitle: 'Our facility management services',
    intro: 'One contact for the cleaning, repairs and upkeep of your building.',
    includes: ['Daily cleaning staff', 'Regular deep cleaning', 'Electrical and plumbing upkeep', 'AC and generator upkeep', 'Garden and outdoor areas', 'Pest control visits', 'Care of empty and rented homes'],
    related: ['commercial-cleaning', 'electrician', 'pest-control'],
  }),
  draft({
    slug: 'moving-services',
    name: 'Moving and relocation',
    summary: 'Homes and offices',
    h1: 'Moving Services in Lahore',
    includesTitle: 'Our moving services',
    intro: 'Get your home or office packed, moved and set up again.',
    includes: ['House shifting', 'Office shifting', 'Packing and unpacking', 'Loading and unloading', 'Furniture opening and fitting', 'Loader and truck', 'Cleaning before or after the move'],
    related: ['home-cleaning', 'handyman', 'ac-maintenance'],
  }),
  draft({
    slug: 'catering',
    name: 'Food and catering',
    summary: 'Family events and offices',
    h1: 'Catering Services in Lahore',
    includesTitle: 'Our catering services',
    intro: 'Tell us the date, the number of guests and the menu you have in mind.',
    includes: ['Weddings and family events', 'Birthdays and small parties', 'Office lunches and meetings', 'Daily office meals', 'Buffet setup', 'Serving staff', 'Crockery and tables'],
    related: ['commercial-cleaning', 'home-cleaning', 'facility-management'],
  }),
];

export const getService = (slug: string) => SERVICES.find((s) => s.slug === slug);

const pages = (...slugs: string[]) => slugs.flatMap((slug) => getService(slug) ?? []);

/** Cleaning leads, because most bookings come from it. */
export const DIVISIONS = [
  {
    id: 'cleaning',
    short: 'Cleaning',
    name: 'Cleaning and hygiene',
    text: 'Our main work, for homes, offices and shops.',
    services: pages(
      'sofa-cleaning', 'deep-cleaning', 'carpet-cleaning', 'home-cleaning', 'mattress-cleaning', 'curtain-cleaning',
      'chair-cleaning', 'commercial-cleaning', 'water-tank-cleaning', 'chandelier-cleaning', 'laundry'
    ),
  },
  {
    id: 'technical',
    short: 'Repairs',
    name: 'Technical maintenance',
    text: 'Repairs and upkeep for your home or building.',
    services: pages('electrician', 'plumber', 'ac-maintenance', 'appliance-repair', 'handyman'),
  },
  {
    id: 'construction',
    short: 'Construction',
    name: 'Construction and interiors',
    text: 'From a fresh coat of paint to a full renovation.',
    services: pages('painting', 'construction-renovation', 'interior-design', 'glass-aluminium', 'gardening'),
  },
  {
    id: 'energy',
    short: 'Solar and car',
    name: 'Solar, security and car care',
    text: 'Panels, cameras and your car.',
    services: pages('solar-panel-cleaning', 'car-detailing', 'solar-installation', 'security-smart-home'),
  },
  {
    id: 'property',
    short: 'Property',
    name: 'Property and business support',
    text: 'Help with the jobs around your property.',
    services: pages('pest-control', 'bed-bugs-treatment', 'facility-management', 'moving-services', 'catering'),
  },
];
