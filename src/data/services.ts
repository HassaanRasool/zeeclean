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
}

const PRICE_NOTE = 'The final price can change with size, material and condition.';

type PortfolioEntry = Pick<Service, 'slug' | 'name' | 'title' | 'description' | 'summary' | 'h1' | 'includesTitle' | 'intro' | 'image' | 'alt' | 'includes' | 'faqs' | 'related'> & {
  /** Name as used inside a sentence. */
  label: string;
  about: string;
  priceDependsOn: string;
};

/** Pages from the owner's service portfolio of 2 January 2027. No rates are confirmed for them yet. */
const portfolio = ({ label, about, priceDependsOn, ...service }: PortfolioEntry): Service => ({
  ...service,
  benefits: ['Price agreed before the work starts', 'One number for all your home and office services', 'Open daily, 9 AM to 10 PM'],
  process: [
    ['Send the details', 'Tell us what you need on WhatsApp, with photos and your area.'],
    ['Agree the price', 'We confirm the price, the day and the time.'],
    ['We do the work', 'The team comes at the agreed time.'],
    ['Check together', 'Look over the work with the team before they leave.'],
  ],
  sections: [
    { heading: `About our ${label}`, text: about },
    { heading: 'What affects the price', text: `The price depends on ${priceDependsOn}.` },
  ],
  faqs: [
    ...service.faqs,
    { q: `How do I get a price for ${label}?`, a: 'Send the details and a few photos on WhatsApp, or fill in the form on this page. We confirm the price before the work starts.' },
    { q: 'Which areas and hours do you cover?', a: 'We work across Lahore and answer messages and calls daily from 9 AM to 10 PM.' },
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
      'Post-construction cleaning',
      'Move-in and move-out cleaning',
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
        heading: 'About our deep cleaning service',
        text: 'Daily cleaning keeps a home presentable, while a deep clean reaches what it leaves behind. Zee Services works through the property from the ceiling fans down, giving proper time to kitchens, washrooms, windows and floors. The service suits occupied homes before Eid or a family event, empty houses before a move and newly finished properties with construction dust. Share the number of rooms and a few photos, and we will confirm the price and the team size before the visit.',
      },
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
      { q: 'Do you clean after construction or painting?', a: 'Yes. Send photos of the dust, paint and cement marks, because they affect the time and the price.' },
      { q: 'Which areas and hours do you cover?', a: 'We work across Lahore and answer messages and calls daily from 9 AM to 10 PM.' },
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
    includes: ['Draining of remaining water', 'Removal of mud and sludge', 'Scrubbing of walls and floor', 'Rinsing and disinfection', 'Cleaning around the lid', 'Overhead and underground tanks'],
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
  portfolio({
    slug: 'chandelier-cleaning',
    name: 'Chandelier cleaning',
    label: 'chandelier cleaning',
    title: 'Chandelier Cleaning in Lahore | Zee Services',
    description:
      'Crystal, glass and metal chandelier cleaning at your home or hall in Lahore. Send a photo on WhatsApp for a price. Open 9 AM to 10 PM.',
    summary: 'Crystal, glass and metal chandeliers',
    h1: 'Chandelier Cleaning in Lahore',
    includesTitle: 'Our chandelier cleaning services',
    intro: 'Careful, piece-by-piece cleaning for chandeliers and hanging lights in homes, halls and offices.',
    includes: [
      'Crystal chandeliers',
      'Glass and metal chandeliers',
      'Hanging lights and lamps',
      'Chandeliers in high ceilings and stairways',
      'Crystals wiped or washed piece by piece',
      'Frame, arms and bulb holders',
    ],
    about:
      'A chandelier is often the first thing guests notice, and dust quickly takes away its shine. Zee Services cleans crystal, glass and metal chandeliers where they hang, with attention to every arm, holder and drop. We look at the height, the fixing and the condition before we begin, so the right ladder and method are used. The service suits homes, wedding halls, hotels and offices that want their lighting to look its best without taking it down themselves.',
    priceDependsOn: 'the size of the chandelier, the number of crystals and the ceiling height',
    faqs: [
      { q: 'Do you take the chandelier down?', a: 'In most cases it is cleaned where it hangs. Send a photo and the ceiling height so we can tell you.' },
      { q: 'Should the power be off?', a: 'Yes. The light is switched off and left to cool before any cleaning starts.' },
      { q: 'Can you clean a chandelier in a double-height lounge?', a: 'Send us a photo and the approximate height. We will confirm the access needed before the visit.' },
    ],
    related: ['deep-cleaning', 'home-cleaning', 'commercial-cleaning'],
  }),
  portfolio({
    slug: 'floor-polishing',
    name: 'Floor polishing and pressure washing',
    label: 'floor polishing',
    title: 'Floor Polishing and Pressure Washing Lahore | Zee Services',
    description:
      'Marble and floor polishing, driveway and terrace pressure washing in Lahore. Send photos and the area size on WhatsApp for a price.',
    summary: 'Marble, tiles, driveways and terraces',
    h1: 'Floor Polishing and Pressure Washing in Lahore',
    includesTitle: 'Our floor care services',
    intro: 'Bring back the shine on indoor floors and clear built-up dirt from outdoor areas.',
    includes: [
      'Marble floor polishing',
      'Chips and terrazzo floor polishing',
      'Tile and grout scrubbing',
      'Driveway and parking area pressure washing',
      'Terrace and courtyard pressure washing',
      'Boundary wall washing',
    ],
    about:
      'Floors carry the daily traffic of a home or workplace, and ordinary mopping cannot remove every mark. Zee Services provides machine scrubbing and polishing for indoor floors, along with pressure washing for driveways, terraces, parking areas and boundary walls. We check the floor material and its condition first, because marble, chips and tiles each need a different approach. The result is a cleaner surface that is easier to maintain and presents your property well.',
    priceDependsOn: 'the floor area, the material and its present condition',
    faqs: [
      { q: 'Which floors can be polished?', a: 'Marble and chips floors can usually be polished. Glazed tiles are scrubbed and cleaned instead.' },
      { q: 'Will polishing remove deep scratches?', a: 'Light marks often improve. Deep scratches may need grinding, which we discuss after seeing the floor.' },
      { q: 'Do you need water and electricity?', a: 'Yes. Please keep a power socket and a water connection available.' },
    ],
    related: ['deep-cleaning', 'commercial-cleaning', 'home-cleaning'],
  }),
  portfolio({
    slug: 'sanitization',
    name: 'Sanitization and disinfection',
    label: 'disinfection services',
    title: 'Disinfection and Sanitization Lahore | Zee Services',
    description:
      'Disinfection for homes, offices, schools and shops in Lahore. Share your area size on WhatsApp and Zee Services will send a price.',
    summary: 'Homes, offices, schools and shops',
    h1: 'Sanitization and Disinfection in Lahore',
    includesTitle: 'Our sanitization services',
    intro: 'Disinfection of rooms, washrooms and frequently touched surfaces for homes and workplaces.',
    includes: [
      'Homes and apartments',
      'Offices and meeting rooms',
      'Schools and training centres',
      'Shops and showrooms',
      'Washrooms and kitchens',
      'Door handles, switches, railings and desks',
    ],
    about:
      'Cleaning removes visible dirt, and disinfection takes hygiene a step further. Zee Services treats rooms, washrooms, kitchens and the surfaces people touch every day, such as handles, switches, railings and desks. The service can be booked alone or added after a deep clean, which gives the best result because disinfectant works better on a clean surface. It is suitable for homes, offices, schools, shops and waiting areas. We tell you beforehand how to prepare and how long to keep the area empty.',
    priceDependsOn: 'the covered area, the number of rooms and how often you need the service',
    faqs: [
      { q: 'Is disinfection the same as cleaning?', a: 'No. Cleaning removes dirt and disinfection treats the surface after it. The two work best together.' },
      { q: 'Do we need to leave the building?', a: 'The treated area should stay empty until it has dried and been aired. We confirm the time for your space.' },
      { q: 'Can you visit on a regular schedule?', a: 'Yes. Tell us how often you need it and we will quote for regular visits.' },
    ],
    related: ['deep-cleaning', 'commercial-cleaning', 'pest-control'],
  }),
  portfolio({
    slug: 'laundry',
    name: 'Laundry and fabric care',
    label: 'laundry services',
    title: 'Laundry and Dry Cleaning in Lahore | Zee Services',
    description:
      'Laundry, dry cleaning and ironing in Lahore for homes, hostels and businesses. Message Zee Services on WhatsApp for rates and timing.',
    summary: 'Washing, dry cleaning and ironing',
    h1: 'Laundry and Fabric Care in Lahore',
    includesTitle: 'Our laundry services',
    intro: 'Laundry, dry cleaning and pressing for households, offices and institutions.',
    includes: [
      'Laundry services',
      'Dry cleaning',
      'Ironing and pressing',
      'Commercial laundry',
      'Blanket and curtain cleaning',
      'Institutional laundry solutions',
    ],
    about:
      'Good fabric care keeps clothes, linen and curtains in use for longer. Zee Services arranges laundry, dry cleaning and ironing for households, along with larger loads for offices, hostels, guest houses and institutions. Every order is discussed first, so you know what will be washed, what should be dry cleaned and when it will be ready. Blankets, quilts and curtains, which are difficult to manage at home, can be included. It is a practical way to hand over a time-consuming household task.',
    priceDependsOn: 'the number of items, the fabric and whether they need washing, dry cleaning or ironing',
    faqs: [
      { q: 'Which clothes need dry cleaning?', a: 'Check the care label. Suits, silk and heavily embroidered clothes are usually dry cleaned.' },
      { q: 'Can you handle laundry for a hostel or guest house?', a: 'Yes. Share the approximate weekly load and we will discuss rates and a schedule.' },
      { q: 'When will my clothes be ready?', a: 'It depends on the load and the fabric. We confirm the timing when you book.' },
    ],
    related: ['curtain-cleaning', 'mattress-cleaning', 'home-cleaning'],
  }),
  portfolio({
    slug: 'electrician',
    name: 'Electrician',
    label: 'electrical services',
    title: 'Electrician in Lahore for Home and Office | Zee Services',
    description:
      'Need an electrician in Lahore? Wiring, repairs, breakers, lighting and UPS work. Send a photo on WhatsApp for a price. 9 AM to 10 PM.',
    summary: 'Wiring, repairs, lighting and UPS',
    h1: 'Electrical Services in Lahore',
    includesTitle: 'Our electrical services',
    intro: 'Electrical installation, fault finding and maintenance for homes, offices and shops.',
    image: '/images/electrician-home-maintenance.jpg',
    alt: 'Electrician working on a home electrical fitting',
    includes: [
      'Electrical installation and wiring',
      'Residential and commercial electrical work',
      'Fault diagnosis and repair',
      'Switches, sockets and lighting installation',
      'Distribution board installation',
      'Circuit breaker and earthing solutions',
      'UPS, inverter and generator wiring',
      'Solar electrical connections',
      'Preventive electrical maintenance',
    ],
    about:
      'Electrical work deserves care, because a small fault can affect the safety of a whole building. Zee Services provides installation, repair and maintenance for homes, offices and shops across Lahore. Our work ranges from a single switch or light to complete wiring, distribution boards and backup power connections. We ask for photos and a short description first, agree the price with you and then carry out the work with the supply isolated. Everything is switched on and checked with you before we leave.',
    priceDependsOn: 'the type of work, the number of points and the parts that are needed',
    faqs: [
      { q: 'My breaker keeps tripping. What should I do?', a: 'Leave it off and do not force it back on. It may point to an overload or a fault, so send us a photo and the details.' },
      { q: 'Who buys the electrical parts?', a: 'We agree this with you before the visit, so you know what is included in the price.' },
      { q: 'Can you check the wiring of an older house?', a: 'Yes. Tell us the size of the house and the problems you notice, and we will arrange a visit.' },
    ],
    related: ['plumber', 'ac-maintenance', 'solar-installation'],
  }),
  portfolio({
    slug: 'plumber',
    name: 'Plumbing',
    label: 'plumbing services',
    title: 'Plumber in Lahore for Home and Office | Zee Services',
    description:
      'Plumber in Lahore for leaks, blocked drains, washroom fittings, geysers and water pumps. Send a photo on WhatsApp for a price.',
    summary: 'Leaks, fittings, drains and pumps',
    h1: 'Plumbing and Sanitary Services in Lahore',
    includesTitle: 'Our plumbing services',
    intro: 'Plumbing repairs, sanitary fittings and water lines for homes and workplaces.',
    includes: [
      'Plumbing installation and repair',
      'Water supply and drainage systems',
      'Leakage detection and repair',
      'Bathroom and kitchen plumbing',
      'Commode and sanitary fixture installation',
      'Water tank and water pump installation',
      'Geyser installation',
      'Sewerage and drainage maintenance',
      'Complete bathroom plumbing solutions',
    ],
    about:
      'A leaking pipe or blocked drain can disturb the routine of an entire household. Zee Services handles plumbing repairs and new installations for kitchens, washrooms, water lines and drainage in homes and commercial buildings. We ask for photos or a short video, identify the likely cause and agree the price before the work begins. From replacing one tap to fitting a complete washroom, the aim is the same: a tidy repair, tested in front of you, with the area left clean.',
    priceDependsOn: 'the type of repair, how easy the pipe is to reach and the fittings required',
    faqs: [
      { q: 'What should I do about a sudden leak?', a: 'Close the main water valve, keep electrical items away from the water and send us a video.' },
      { q: 'Can you find a leak inside a wall?', a: 'We check the visible lines and signs of damp first, then tell you whether the wall needs to be opened.' },
      { q: 'Do you fit items that I have already bought?', a: 'Yes. Send a photo of the fitting and the place where it will be installed.' },
    ],
    related: ['water-filtration', 'electrician', 'construction-renovation'],
  }),
  portfolio({
    slug: 'ac-maintenance',
    name: 'AC service and repair',
    label: 'AC services',
    title: 'AC Service and Repair in Lahore | Zee Services',
    description:
      'AC service, repair, gas refilling and installation in Lahore for split and inverter units. Message Zee Services on WhatsApp for a price.',
    summary: 'AC, HVAC and refrigeration',
    h1: 'AC, HVAC and Refrigeration Services in Lahore',
    includesTitle: 'Our AC and cooling services',
    intro: 'Installation, servicing and repair of air conditioning, ventilation and refrigeration.',
    includes: [
      'AC installation and maintenance',
      'AC servicing and repair',
      'AC gas refilling',
      'Split and inverter AC solutions',
      'Central HVAC systems',
      'Ventilation systems',
      'Refrigerator and freezer repair',
      'Commercial refrigeration',
    ],
    about:
      'Lahore summers put cooling equipment under heavy load, and a neglected unit cools less while it uses more power. Zee Services installs, services and repairs split and inverter air conditioners, and supports ventilation, central HVAC and commercial refrigeration. Tell us the model, the capacity and what you have noticed, and we will advise on the next step. Regular servicing before the season keeps filters and coils clean and helps you find small problems before the hottest weeks arrive.',
    priceDependsOn: 'the type and capacity of the unit, the fault and any gas or parts required',
    faqs: [
      { q: 'How often should an AC be serviced?', a: 'Once before summer is a sensible minimum. Units in heavy use or dusty places benefit from a second service.' },
      { q: 'Why is my AC running but not cooling?', a: 'Dirty filters, a blocked outdoor unit, low gas or an electrical fault are common reasons. The unit has to be checked to confirm.' },
      { q: 'Does an AC need gas every year?', a: 'No. Gas does not get used up in normal running, so a low level usually means there is a leak to find.' },
    ],
    related: ['appliance-repair', 'electrician', 'solar-installation'],
  }),
  portfolio({
    slug: 'appliance-repair',
    name: 'Appliance installation and repair',
    label: 'appliance repair',
    title: 'Home Appliance Repair in Lahore | Zee Services',
    description:
      'Washing machine, fridge, microwave and water dispenser repair in Lahore. Send the brand, model and problem on WhatsApp for a price.',
    summary: 'Washing machines, fridges, ovens',
    h1: 'Home Appliance Repair in Lahore',
    includesTitle: 'Our appliance services',
    intro: 'Repair, installation and care for the appliances your household depends on.',
    includes: [
      'Washing machine repair',
      'Refrigerator and freezer repair',
      'Microwave and oven repair',
      'Dishwasher installation',
      'Water dispenser repair',
      'Kitchen appliance maintenance',
    ],
    about:
      'When an appliance stops working, the first question is whether it is worth repairing. Zee Services helps you answer that before you spend more than you need to. Share the brand, the model and the problem, along with a photo or video, and we will explain the options. We work on washing machines, refrigerators, freezers, ovens, dishwashers and water dispensers, and we install new units as well. You receive a clear price before the repair, including any part that has to be replaced.',
    priceDependsOn: 'the appliance, its model, the fault and the cost of any parts',
    faqs: [
      { q: 'What details should I send?', a: 'Send the brand, the model number, a photo and a short description of the fault.' },
      { q: 'Can every appliance be repaired?', a: 'Not always. If parts are unavailable or the repair costs too much, we will tell you.' },
      { q: 'Is my appliance still under company warranty?', a: 'Check your warranty card first. An outside repair can affect a company warranty that is still valid.' },
    ],
    related: ['ac-maintenance', 'electrician', 'handyman'],
  }),
  portfolio({
    slug: 'handyman',
    name: 'Handyman',
    label: 'handyman services',
    title: 'Handyman Services in Lahore | Zee Services',
    description:
      'Furniture assembly, door and lock repair, TV mounting, carpentry and small repairs in Lahore. Send your list on WhatsApp for a price.',
    summary: 'Carpentry, fitting and small repairs',
    h1: 'Handyman and General Maintenance in Lahore',
    includesTitle: 'Our handyman services',
    intro: 'One visit for the small repairs and fittings that keep getting postponed.',
    includes: [
      'Furniture assembly and repair',
      'Door and lock maintenance',
      'TV and fixture installation',
      'Carpentry',
      'Minor household repairs',
      'Commercial property maintenance',
      'General repair and maintenance',
    ],
    about:
      'Every property collects small jobs: a door that sticks, a loose handle, a shelf that was never fitted. Zee Services brings them together in one planned visit, so you do not have to look for a different person each time. Send us your list with photos and we will quote for the complete visit. We assemble furniture, mount televisions and fixtures, repair doors and locks and take on light carpentry for homes, offices, shops and rental properties across Lahore.',
    priceDependsOn: 'the number of jobs on your list, the time they need and any material',
    faqs: [
      { q: 'Can I book several small jobs together?', a: 'Yes, and it is usually the better way. Send the full list so that we bring the right tools.' },
      { q: 'Do I need to buy the material?', a: 'We can discuss it when you book. Some customers buy it themselves and others ask us to arrange it.' },
      { q: 'Can you mount a TV on any wall?', a: 'Most solid walls are suitable. Send a photo of the wall and the TV size so that we can confirm.' },
    ],
    related: ['electrician', 'plumber', 'painting'],
  }),
  portfolio({
    slug: 'water-filtration',
    name: 'Water filters, RO plants and pumps',
    label: 'water management services',
    title: 'Water Filter and RO Plant Lahore | Zee Services',
    description:
      'Water filtration, RO plant installation and maintenance, pumps and tank cleaning in Lahore. Message Zee Services on WhatsApp for a price.',
    summary: 'Filtration, RO plants and pumps',
    h1: 'Water Management Solutions in Lahore',
    includesTitle: 'Our water management services',
    intro: 'Filtration, RO plants, pumps and tank care for homes and businesses.',
    includes: [
      'Water filtration systems',
      'RO plant installation and maintenance',
      'Water pump installation',
      'Water purification solutions',
      'Water tank cleaning',
      'Water tank disinfection',
    ],
    about:
      'Water passes through a tank, a pump, pipes and a filter before it reaches your glass, and each part affects its quality. Zee Services looks after that whole path. We install and maintain filtration systems and RO plants, fit water pumps and clean and disinfect storage tanks. Share your water source, the number of users and any concern about taste or colour, and we will suggest a suitable arrangement. The service is available for homes, offices, schools and other workplaces.',
    priceDependsOn: 'the system size, the quality of your water and the parts you choose',
    faqs: [
      { q: 'Do I need an RO plant or a simple filter?', a: 'It depends on what is in your water. A laboratory water test is the reliable way to decide.' },
      { q: 'How often do filters need changing?', a: 'Follow the maker’s schedule and change them sooner if the flow or taste changes.' },
      { q: 'Can you clean the tank in the same visit?', a: 'Yes. Mention the tank size and type when you book.' },
    ],
    related: ['water-tank-cleaning', 'plumber', 'appliance-repair'],
  }),
  portfolio({
    slug: 'painting',
    name: 'Painting',
    label: 'painting services',
    title: 'House Painting Services in Lahore | Zee Services',
    description:
      'Interior and exterior painting, wall texture, wallpaper and damp treatment in Lahore. Send room sizes on WhatsApp for a price.',
    summary: 'Walls, wood, texture and waterproof coats',
    h1: 'Painting and Decorative Solutions in Lahore',
    includesTitle: 'Our painting services',
    intro: 'Interior and exterior painting with the surface preparation that makes a finish last.',
    includes: [
      'Interior and exterior painting',
      'Residential and commercial painting',
      'Wall texture and decorative finishes',
      'Wood polishing',
      'Spray painting',
      'Wallpaper installation',
      'Wall putty and primer',
      'Waterproof coatings',
      'Dampness treatment',
      'Repainting and maintenance',
    ],
    about:
      'A lasting paint finish begins long before the first coat. Zee Services prepares the surface, fills cracks, applies putty and primer where needed and only then moves on to colour. We paint homes, offices and shops, inside and out, and provide wall textures, wood polishing, spray painting and wallpaper. If a wall shows damp, we discuss the cause and treatment first, so that fresh paint is not spoiled later. You agree the colours, materials and schedule before the work starts.',
    priceDependsOn: 'the wall area, its condition, the paint you choose and the number of coats',
    faqs: [
      { q: 'Can you paint while we live in the house?', a: 'Yes. We can work room by room. Furniture is moved or covered first.' },
      { q: 'Will new paint hide a damp patch?', a: 'Only for a while. The source of the damp should be treated before painting.' },
      { q: 'Who selects the paint brand?', a: 'You do. We explain the options and quote for the one you choose.' },
    ],
    related: ['construction-renovation', 'interior-design', 'handyman'],
  }),
  portfolio({
    slug: 'construction-renovation',
    name: 'Construction and renovation',
    label: 'construction and renovation services',
    title: 'Construction and Renovation Lahore | Zee Services',
    description:
      'House construction, grey structure, turnkey and renovation work in Lahore. Share your plot size or photos on WhatsApp to discuss it.',
    summary: 'Grey structure, turnkey, renovation',
    h1: 'Construction and Renovation in Lahore',
    includesTitle: 'Our construction services',
    intro: 'Building, renovation and finishing work for homes, offices and commercial property.',
    includes: [
      'Residential and commercial construction',
      'Grey structure construction',
      'Turnkey projects',
      'House and office renovation',
      'Kitchen and bathroom renovation',
      'Masonry and plastering',
      'Tile, marble and flooring installation',
      'False ceiling and gypsum work',
      'Waterproofing',
      'Property improvement and maintenance',
    ],
    about:
      'Building or renovating a property involves many trades, and keeping them in order is half the work. Zee Services takes on residential and commercial construction, grey structure, turnkey projects and renovation, from a single washroom to a complete house. We begin with your drawings, photos or a site visit, then set out the scope, materials and stages in writing. That gives you a clear basis for decisions and payments. Masonry, flooring, ceilings and waterproofing can be arranged within the same project.',
    priceDependsOn: 'the covered area, the scope, the materials and the condition of the site',
    faqs: [
      { q: 'What is the difference between grey structure and turnkey?', a: 'Grey structure covers the basic building without finishing. Turnkey includes the finishing, so the property is ready to use.' },
      { q: 'Can you renovate only a kitchen or a washroom?', a: 'Yes. Send photos and measurements to begin.' },
      { q: 'What do you need for an estimate?', a: 'Share the plot or room size, drawings if you have them, photos and the finish you have in mind.' },
    ],
    related: ['interior-design', 'painting', 'glass-aluminium'],
  }),
  portfolio({
    slug: 'interior-design',
    name: 'Interior design',
    label: 'interior design services',
    title: 'Interior Design Services in Lahore | Zee Services',
    description:
      'Home and office interior design in Lahore: kitchens, bedrooms, custom furniture and 3D views. Share your space on WhatsApp to begin.',
    summary: 'Homes, offices, kitchens and furniture',
    h1: 'Interior Design and Decoration in Lahore',
    includesTitle: 'Our interior design services',
    intro: 'Well-planned interiors for homes, offices and commercial spaces.',
    includes: [
      'Residential interior design',
      'Commercial interior design',
      'Office interiors',
      'Kitchen and bedroom design',
      'Custom furniture',
      'Modular kitchens',
      'False ceilings',
      'Lighting and space planning',
      '3D interior visualization',
    ],
    about:
      'A well-designed room looks good because it works well first. Zee Services plans interiors around how you live or work, looking at movement, storage, light and budget before colours and furniture. We design bedrooms, kitchens, lounges, offices and shops, and can show you the idea in a 3D view before anything is made. Modular kitchens, custom furniture, false ceilings and lighting can be planned together, so the finished space feels consistent and the work on site runs in a sensible order.',
    priceDependsOn: 'the size of the space, the level of detail and whether furniture and fitting are included',
    faqs: [
      { q: 'Can I see the design before the work starts?', a: 'Yes. Ask for a 3D view when you discuss your project.' },
      { q: 'Do you design a single room?', a: 'Yes. Send photos, measurements and a few pictures of styles you like.' },
      { q: 'Can I use my existing furniture?', a: 'Yes. Tell us which pieces will stay and we will plan around them.' },
    ],
    related: ['construction-renovation', 'painting', 'glass-aluminium'],
  }),
  portfolio({
    slug: 'glass-aluminium',
    name: 'Glass, aluminium and fabrication',
    label: 'glass, aluminium and steel work',
    title: 'Glass and Aluminium Work in Lahore | Zee Services',
    description:
      'Aluminium windows, glass partitions, shower glass, railings, gates and welding in Lahore. Send sizes on WhatsApp for a price.',
    summary: 'Windows, partitions, railings, gates',
    h1: 'Glass, Aluminium and Fabrication in Lahore',
    includesTitle: 'Our glass, aluminium and steel services',
    intro: 'Made-to-measure glass, aluminium and steel work for homes and businesses.',
    includes: [
      'Aluminium doors and windows',
      'Glass partitions',
      'Shower glass installation',
      'Glass railings',
      'Steel fabrication',
      'Welding and metal repairs',
      'Gates and grills',
    ],
    about:
      'Glass, aluminium and steel have to be measured correctly the first time. Zee Services supplies and fits windows, doors, partitions, shower glass, railings, gates and grills made to the size of your opening. Share rough measurements and a photo for a first estimate, and exact sizes are taken on site before anything is cut. We also handle welding and metal repairs for existing gates, grills and sheds. The work suits new homes, renovations, offices and shop fronts across Lahore.',
    priceDependsOn: 'the measurements, the glass or metal thickness and the hardware you choose',
    faqs: [
      { q: 'Can I get a price from rough sizes?', a: 'Yes, as an estimate. The final price follows once exact sizes are taken on site.' },
      { q: 'Which glass is used for showers and railings?', a: 'Tempered safety glass is the usual choice. We confirm the thickness for your design.' },
      { q: 'Do you repair old gates and grills?', a: 'Yes. Send photos of the damage and we will tell you if welding is enough.' },
    ],
    related: ['construction-renovation', 'interior-design', 'handyman'],
  }),
  portfolio({
    slug: 'gardening',
    name: 'Gardening and landscaping',
    label: 'gardening services',
    title: 'Gardening and Landscaping in Lahore | Zee Services',
    description:
      'Lawn mowing, planting, trimming, irrigation and landscape design in Lahore. Send photos of your garden on WhatsApp for a price.',
    summary: 'Lawns, plants, trees and irrigation',
    h1: 'Gardening and Landscaping in Lahore',
    includesTitle: 'Our gardening services',
    intro: 'Garden care and landscape design for homes, offices and housing projects.',
    includes: [
      'Garden maintenance',
      'Lawn installation and mowing',
      'Plantation and gardening',
      'Landscape design',
      'Tree and hedge trimming',
      'Irrigation systems',
      'Outdoor space maintenance',
    ],
    about:
      'A garden needs steady attention, especially through Lahore’s long summer. Zee Services maintains lawns, plants, hedges and trees, and designs new outdoor spaces for homes, offices and commercial property. We look at the sunlight, soil and water available, then recommend plants and a routine that suits the space. You can book one visit to bring an overgrown garden back into shape, or arrange regular care so it stays that way. Irrigation and new lawns can be added when needed.',
    priceDependsOn: 'the size of the garden, its condition and how often you need a visit',
    faqs: [
      { q: 'Can I arrange regular visits?', a: 'Yes. Tell us the size of your garden and how often you would like us to come.' },
      { q: 'When is a good time to plant a new lawn?', a: 'Warm months suit most local lawn grasses, with careful watering in the first weeks.' },
      { q: 'Do you remove the cuttings?', a: 'Tell us when you book, so that removal is included in the quote.' },
    ],
    related: ['home-cleaning', 'pest-control', 'facility-management'],
  }),
  portfolio({
    slug: 'solar-installation',
    name: 'Solar system installation',
    label: 'solar installation',
    title: 'Solar System Installation in Lahore | Zee Services',
    description:
      'On-grid and hybrid solar systems, inverters, batteries and maintenance in Lahore. Send your electricity bill on WhatsApp to begin.',
    summary: 'On-grid, hybrid, inverters, batteries',
    h1: 'Solar Energy and Power Solutions in Lahore',
    includesTitle: 'Our solar services',
    intro: 'Solar systems planned around your electricity use, roof and budget.',
    includes: [
      'Solar panel installation',
      'On-grid and hybrid solar systems',
      'Solar inverter installation',
      'Battery installation',
      'Solar panel cleaning',
      'Solar maintenance and troubleshooting',
    ],
    about:
      'A solar system should be sized for your actual use, not for a standard package. Zee Services starts with your electricity bill, your roof space and the appliances you want to run, then recommends an on-grid or hybrid system with suitable panels, inverter and batteries. We also maintain and troubleshoot systems that are already installed and clean panels that have lost output to dust. You receive the proposed equipment and price in writing, so you can compare it properly before you decide.',
    priceDependsOn: 'the system size, the equipment you choose and the type of roof',
    faqs: [
      { q: 'What is the difference between on-grid and hybrid?', a: 'An on-grid system works with the electricity supply. A hybrid system adds batteries, so selected loads can run during an outage.' },
      { q: 'What do you need to suggest a system?', a: 'A recent electricity bill, a photo of the roof and a list of the appliances you want to run.' },
      { q: 'My solar output has dropped. Can you check it?', a: 'Yes. Dust, shade, wiring or the inverter may be the cause. Send a photo of the panels and the inverter display.' },
    ],
    related: ['solar-panel-cleaning', 'electrician', 'security-smart-home'],
  }),
  portfolio({
    slug: 'security-smart-home',
    name: 'Security and smart home',
    label: 'security and smart home services',
    title: 'CCTV Installation in Lahore | Zee Services',
    description:
      'CCTV cameras, smart locks, alarms, access control and video doorbells in Lahore. Share your property type on WhatsApp for a price.',
    summary: 'CCTV, locks, alarms and automation',
    h1: 'Security and Smart Home Solutions in Lahore',
    includesTitle: 'Our security and smart home services',
    intro: 'Cameras, locks, alarms and automation for homes, shops and offices.',
    includes: [
      'CCTV installation',
      'Security camera maintenance',
      'Smart locks',
      'Access control systems',
      'Security alarms',
      'Video doorbells',
      'Smart home automation',
    ],
    about:
      'Good security starts with knowing which doors, gates and corners matter most. Zee Services plans and installs CCTV cameras, smart locks, access control, alarms and video doorbells for homes, shops and offices. We consider the entry points, lighting and internet connection at your property, then recommend equipment that covers the important areas without unnecessary extras. After installation, we show you how to view the cameras and manage access from your phone. Maintenance is also available for systems that are already in place.',
    priceDependsOn: 'the number of devices, the equipment you choose and the wiring required',
    faqs: [
      { q: 'How many cameras do I need?', a: 'It depends on your entry points and the areas you want to cover. Send a simple plan or photos and we will suggest a number.' },
      { q: 'Can I view the cameras on my phone?', a: 'Most modern systems allow it with an internet connection. We set it up with you.' },
      { q: 'Who keeps the passwords?', a: 'You do. Change them after installation and share them only with people you trust.' },
    ],
    related: ['electrician', 'solar-installation', 'handyman'],
  }),
  portfolio({
    slug: 'pest-control',
    name: 'Pest control',
    label: 'pest control',
    title: 'Pest Control Services in Lahore | Zee Services',
    description:
      'Termite, cockroach, mosquito, rodent and bed bug control in Lahore for homes and businesses. Send details on WhatsApp for a price.',
    summary: 'Termites, cockroaches, rodents, mosquitoes',
    h1: 'Pest Control Services in Lahore',
    includesTitle: 'Our pest control services',
    intro: 'Treatment and prevention for homes, restaurants, offices and warehouses.',
    includes: [
      'Bed bug treatment',
      'Termite control',
      'Cockroach treatment',
      'Mosquito and fly control',
      'Rodent control',
      'Residential and commercial pest management',
      'Preventive pest control',
      'Disinfection services',
    ],
    about:
      'Pests are easier to control when the source is found early. Zee Services treats homes and commercial properties for termites, cockroaches, rodents, mosquitoes, flies and bed bugs. We ask where you have seen activity, look at likely entry points and explain the treatment before it begins. You also receive simple instructions on preparation, airing the rooms and keeping children and pets away from treated areas. For restaurants, offices and warehouses, regular preventive visits can be arranged so that a small problem stays small.',
    priceDependsOn: 'the type of pest, the size of the property and the number of visits needed',
    faqs: [
      { q: 'How should I prepare for a treatment?', a: 'Cover or remove food, utensils and children’s items. We send instructions for your treatment when you book.' },
      { q: 'Should children and pets stay away?', a: 'Yes. Keep them out of treated rooms until the time we advise has passed and the rooms are aired.' },
      { q: 'Will one visit be enough?', a: 'Some problems settle after one visit, while termites and bed bugs often need follow-up. We tell you what to expect.' },
    ],
    related: ['bed-bugs-treatment', 'deep-cleaning', 'sanitization'],
  }),
  portfolio({
    slug: 'bed-bugs-treatment',
    name: 'Bed bugs treatment',
    label: 'bed bugs treatment',
    title: 'Bed Bugs Treatment in Lahore | Zee Services',
    description:
      'Bed bugs (khatmal) treatment for beds, mattresses, sofas and rooms in Lahore. Send photos on WhatsApp and get a price before the visit.',
    summary: 'Beds, mattresses, sofas and rooms',
    h1: 'Bed Bugs Treatment in Lahore',
    includesTitle: 'Our bed bugs (khatmal) services',
    intro: 'Treatment for beds, mattresses and the hidden places around them.',
    includes: [
      'Inspection of the room',
      'Beds and mattresses',
      'Sofas and chairs',
      'Cupboards and wall cracks',
      'Carpets and curtains',
      'Follow-up visit when needed',
    ],
    about:
      'Bed bugs, or khatmal, hide in seams, joints and wall cracks, so treating the mattress alone is rarely enough. Zee Services looks at the whole sleeping area, including the bed frame, headboard, sofas and nearby cupboards, and explains the plan before starting. We tell you how to wash bedding, empty drawers and prepare the room, because preparation has a large effect on the outcome. Eggs can survive a first treatment, so a follow-up visit is planned whenever it is needed.',
    priceDependsOn: 'the number of rooms, the furniture in them and how far the problem has spread',
    faqs: [
      { q: 'How do I know it is bed bugs?', a: 'Look for small dark spots on the mattress seams, tiny shells and itchy bites after sleeping. Send a clear photo if you are unsure.' },
      { q: 'Do I have to throw away my mattress?', a: 'Usually not. We look at its condition first and tell you if treatment makes sense.' },
      { q: 'How should I wash the bedding?', a: 'Use hot water if the fabric allows it, dry it fully and keep it in closed bags until the treatment is complete.' },
    ],
    related: ['pest-control', 'mattress-cleaning', 'sofa-cleaning'],
  }),
  portfolio({
    slug: 'facility-management',
    name: 'Facility and property management',
    label: 'facility management',
    title: 'Facility Management in Lahore | Zee Services',
    description:
      'Facility and property management in Lahore: cleaning, maintenance contracts, staff and repairs. Discuss your building on WhatsApp.',
    summary: 'Offices, buildings and homes',
    h1: 'Facility and Property Management in Lahore',
    includesTitle: 'Our facility management services',
    intro: 'One contact for the cleaning, maintenance and upkeep of your property.',
    includes: [
      'Residential facility management',
      'Commercial facility management',
      'Office maintenance contracts',
      'Building maintenance',
      'Cleaning and maintenance staff management',
      'Preventive maintenance',
      'Property inspection and repair coordination',
    ],
    about:
      'Managing a building means following up on cleaning, electrical faults, plumbing, cooling and staff, often with a different contact for each. Zee Services brings these responsibilities together under one point of contact for offices, residential buildings and commercial property. We begin with a walk through the building, agree which tasks are covered and how often, and prepare a plan that suits your budget. Planned maintenance and regular inspection reduce sudden breakdowns, and you always know whom to call when something needs attention.',
    priceDependsOn: 'the size of the property, the services covered and the number of visits or staff',
    faqs: [
      { q: 'Can we choose only some of the services?', a: 'Yes. Many clients begin with cleaning and add maintenance later.' },
      { q: 'Do you offer monthly contracts?', a: 'Yes, we can discuss a monthly arrangement after seeing the property and your requirements.' },
      { q: 'Can you look after a house while the owner is abroad?', a: 'Yes. Tell us what you need checked and how often, and we will prepare a plan.' },
    ],
    related: ['commercial-cleaning', 'electrician', 'gardening'],
  }),
  portfolio({
    slug: 'moving-services',
    name: 'Moving and relocation',
    label: 'moving services',
    title: 'House Shifting Services in Lahore | Zee Services',
    description:
      'House shifting and office relocation in Lahore with packing, loading and furniture assembly. Share both areas on WhatsApp for a price.',
    summary: 'House shifting and office relocation',
    h1: 'Moving, Shifting and Relocation in Lahore',
    includesTitle: 'Our moving services',
    intro: 'Organised house shifting and office relocation, from packing to setting up again.',
    includes: [
      'Residential shifting',
      'Office relocation',
      'Furniture packing and transportation',
      'Loading and unloading',
      'Packing and unpacking',
      'Furniture dismantling and reassembly',
    ],
    about:
      'A move goes smoothly when it is planned before the truck arrives. Zee Services supports house shifting and office relocation with packing, loading, transport, unloading and furniture reassembly. Share both locations, the floors, a list of large items and a few photos, and we will plan the vehicle and team accordingly. Fragile items are packed separately and furniture is dismantled where needed. You can also book cleaning for the old or new property, so the whole move is handled through one contact.',
    priceDependsOn: 'the amount of furniture, the distance, the floors and the packing required',
    faqs: [
      { q: 'How early should I book?', a: 'As early as you can, especially for the end of the month. Tell us your date and we will confirm availability.' },
      { q: 'What should I keep with me?', a: 'Carry cash, jewellery, documents and medicines yourself.' },
      { q: 'Can you move an office outside working hours?', a: 'Tell us your preferred time and we will check whether it can be arranged.' },
    ],
    related: ['home-cleaning', 'handyman', 'deep-cleaning'],
  }),
  portfolio({
    slug: 'car-detailing',
    name: 'Car detailing',
    label: 'car detailing',
    title: 'Car Detailing in Lahore at Your Home | Zee Services',
    description:
      'Interior and exterior car detailing in Lahore, with polishing, ceramic coating and PPF. Send your car model on WhatsApp for a price.',
    summary: 'Interior and exterior, at your home',
    h1: 'Car Detailing in Lahore',
    includesTitle: 'Our car detailing services',
    intro: 'Interior and exterior care for your car, from a thorough clean to paint protection.',
    image: '/images/car-washing-detailing.jpg',
    alt: 'Black car covered in foam being washed by hand',
    includes: [
      'Interior and exterior detailing',
      'Deep interior cleaning',
      'Upholstery and leather treatment',
      'Engine bay cleaning',
      'Paint correction and polishing',
      'Ceramic and graphene coating',
      'Headlight restoration',
      'Scratch removal',
      'Paint protection film',
      'Vehicle sanitization',
    ],
    about:
      'A car that is cared for is more pleasant to drive and easier to sell. Zee Services offers interior and exterior detailing in Lahore, from seats, carpets and dashboard to paint polishing and protective coatings. We look at the condition of the cabin and paint first, and recommend only the work that will make a visible difference. Basic detailing can be done at your home with water and power available, while coatings and paint protection film may need a controlled space, which we confirm when you book.',
    priceDependsOn: 'the size of the car, its condition and the treatment you choose',
    faqs: [
      { q: 'What do you need at my home?', a: 'A parking space, a water connection and a power socket.' },
      { q: 'Can every scratch be removed?', a: 'Light marks can often be polished out. Scratches that reach the metal usually need repainting.' },
      { q: 'What is the difference between polishing and coating?', a: 'Polishing improves the paint surface. A coating is applied afterwards to help protect it.' },
    ],
    related: ['sofa-cleaning', 'carpet-cleaning', 'sanitization'],
  }),
  portfolio({
    slug: 'event-catering',
    name: 'Wedding and event catering',
    label: 'event catering',
    title: 'Wedding and Event Catering in Lahore | Zee Services',
    description:
      'Wedding, birthday and family event catering in Lahore with buffet arrangements. Send your date and guest count on WhatsApp for a price.',
    summary: 'Weddings, parties and family events',
    h1: 'Wedding and Event Catering in Lahore',
    includesTitle: 'Our event catering services',
    intro: 'Pakistani cuisine and organised service for weddings, parties and family events.',
    includes: [
      'Wedding catering',
      'Birthday and family event catering',
      'Pakistani traditional cuisine',
      'Buffet arrangements',
      'BBQ, biryani, handi and daig',
      'Refreshments and snacks',
    ],
    about:
      'Food is what guests remember, and good planning is what makes it work. Zee Services provides catering for weddings, birthdays and family events, with Pakistani favourites and complete buffet arrangements. Share the date, the venue, the number of guests and your budget, and we will suggest a menu and serving style to match. Quantities, dishes and timing are agreed in advance, so nothing is left to the last day and you are free to look after your guests.',
    priceDependsOn: 'the menu, the number of guests, the venue and the serving arrangements',
    faqs: [
      { q: 'How early should I book for a wedding?', a: 'As soon as the date is fixed. Wedding season dates fill quickly.' },
      { q: 'Can I choose my own menu?', a: 'Yes. Tell us the dishes you have in mind and we will prepare a quote around them.' },
      { q: 'Can you manage food allergies?', a: 'Tell us about any allergy before the menu is confirmed, so that we can say clearly what is possible.' },
    ],
    related: ['pakistani-food', 'office-meals', 'deep-cleaning'],
  }),
  portfolio({
    slug: 'office-meals',
    name: 'Corporate catering and office meals',
    label: 'corporate catering',
    title: 'Office Lunch and Corporate Catering Lahore | Zee Services',
    description:
      'Daily office meals, corporate catering and institutional food supply in Lahore. Share your headcount on WhatsApp for a price.',
    summary: 'Daily meals, meetings and institutions',
    h1: 'Corporate Catering and Office Meals in Lahore',
    includesTitle: 'Our corporate food services',
    intro: 'Regular meals and event catering for offices, schools and institutions.',
    includes: [
      'Corporate catering',
      'Office meal supply',
      'Breakfast, lunch and dinner arrangements',
      'Meeting refreshments and snacks',
      'Buffet arrangements',
      'Institutional food supply',
    ],
    about:
      'A dependable meal arrangement saves a workplace time every single day. Zee Services supplies office lunches, breakfast and dinner arrangements, refreshments for meetings and food for schools, hostels and other institutions. Tell us the number of people, the days, the serving time and the budget per person, and we will propose a rotating menu for your approval. You can begin with a short trial order, share feedback from your team and then settle on a regular schedule that suits everyone.',
    priceDependsOn: 'the number of people, the menu, the days per week and the delivery location',
    faqs: [
      { q: 'Can we start with a trial?', a: 'Yes. Ask for a small trial order before you decide on a regular arrangement.' },
      { q: 'Can the menu change through the week?', a: 'Yes. We can plan a rotating menu with you in advance.' },
      { q: 'Do you supply food to schools and hostels?', a: 'Share the number of people and the meal times, and we will discuss a suitable arrangement.' },
    ],
    related: ['event-catering', 'pakistani-food', 'commercial-cleaning'],
  }),
  portfolio({
    slug: 'pakistani-food',
    name: 'Biryani, BBQ, handi and daig',
    label: 'daig and BBQ orders',
    title: 'Daig, Biryani and BBQ Orders in Lahore | Zee Services',
    description:
      'Order biryani, BBQ, handi and daig in Lahore for family gatherings and events. Send the quantity and date on WhatsApp for a price.',
    summary: 'Traditional food for any gathering',
    h1: 'Biryani, BBQ, Handi and Daig in Lahore',
    includesTitle: 'Our traditional food services',
    intro: 'Traditional Pakistani food cooked to order for gatherings large and small.',
    includes: [
      'Biryani and pulao',
      'BBQ',
      'Handi dishes',
      'Daig orders',
      'Pakistani traditional cuisine',
      'Food for religious and family gatherings',
    ],
    about:
      'Some occasions call for a proper daig, a smoky BBQ or a handi shared around the table. Zee Services takes orders for traditional Pakistani food for family gatherings, religious events, offices and celebrations. Tell us the number of people, the dishes, the spice level and the time you want to serve, and we will help you choose the right quantity. Orders are confirmed in advance with a clear price, and delivery within Lahore can be discussed when you place the order.',
    priceDependsOn: 'the dishes, the quantity, the ingredients you choose and the delivery area',
    faqs: [
      { q: 'How many people does one daig serve?', a: 'It depends on the dish and the size of the daig. Tell us your guest count and we will suggest the quantity.' },
      { q: 'How much notice do you need?', a: 'Tell us as early as possible, because large orders need time to arrange. We confirm availability for your date.' },
      { q: 'Can you adjust the spice level?', a: 'Yes. Mention it when you order, especially if children or elderly guests will be eating.' },
    ],
    related: ['event-catering', 'home-food-delivery', 'office-meals'],
  }),
  portfolio({
    slug: 'home-food-delivery',
    name: 'Home food delivery',
    label: 'home food delivery',
    title: 'Home Food Delivery in Lahore | Zee Services',
    description:
      'Breakfast, lunch and dinner delivered at home in Lahore. Message Zee Services on WhatsApp with your area and the meals you need.',
    summary: 'Breakfast, lunch and dinner at home',
    h1: 'Home Food Delivery in Lahore',
    includesTitle: 'Our home food services',
    intro: 'Home meals for busy families, working people and elderly parents.',
    includes: [
      'Breakfast, lunch and dinner arrangements',
      'Home food delivery',
      'Regular meal orders',
      'Meals for guests at home',
      'Snacks and refreshments',
    ],
    about:
      'Cooking every day is not always possible, especially with long working hours, illness at home or a full house of guests. Zee Services arranges home food delivery in Lahore for single meals and regular orders. Tell us your area, the number of people, the meals you need and any foods to avoid, and we will confirm the menu, timing and price. It suits families, students, working professionals and anyone arranging meals for parents who live on their own.',
    priceDependsOn: 'the menu, the number of meals, how often you order and your area',
    faqs: [
      { q: 'Can I order meals for the whole month?', a: 'Tell us the number of people and days, and we will discuss a regular arrangement.' },
      { q: 'Can I ask for less oil or spice?', a: 'Yes. Mention your preference before the order is confirmed.' },
      { q: 'Which meal times are available?', a: 'Send us the time you need and your area, and we will confirm if it can be arranged.' },
    ],
    related: ['pakistani-food', 'office-meals', 'home-cleaning'],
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
      'chair-cleaning', 'commercial-cleaning', 'water-tank-cleaning', 'chandelier-cleaning', 'floor-polishing', 'sanitization', 'laundry'
    ),
  },
  {
    id: 'technical',
    short: 'Repairs',
    name: 'Technical maintenance',
    text: 'Repairs and upkeep for your home or building.',
    services: pages('electrician', 'plumber', 'ac-maintenance', 'appliance-repair', 'handyman', 'water-filtration'),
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
    services: pages('pest-control', 'bed-bugs-treatment', 'facility-management', 'moving-services'),
  },
  {
    id: 'food',
    short: 'Food',
    name: 'Food and catering',
    text: 'For weddings, offices and your home.',
    services: pages('event-catering', 'office-meals', 'pakistani-food', 'home-food-delivery'),
  },
];
