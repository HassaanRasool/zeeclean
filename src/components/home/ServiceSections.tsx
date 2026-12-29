import Image from 'next/image';
import Link from 'next/link';
import { Bug, BedDouble, Check, PaintRoller, Wrench, Zap } from 'lucide-react';
import { quoteLink } from '@/components/layout/PageShell';
import { getService } from '@/data/services';

const JUMP_LINKS = [
  ['Sofa', 'sofa-cleaning'],
  ['Carpet', 'carpet-cleaning'],
  ['Deep cleaning', 'deep-cleaning'],
  ['House', 'home-cleaning'],
  ['Mattress', 'mattress-cleaning'],
  ['Curtains', 'curtain-cleaning'],
  ['Office', 'commercial-cleaning'],
  ['Water tank', 'water-tank-cleaning'],
  ['Solar', 'solar-panel-cleaning'],
  ['Car', 'car-detailing'],
  ['Repairs', 'maintenance'],
  ['Pest control', 'pest-control'],
];

const service = (slug: string) => getService(slug)!;

const Actions = ({ slug, light }: { slug: string; light?: boolean }) => {
  const { name } = service(slug);
  return (
    <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
      <a href={quoteLink(name)} target="_blank" rel="noopener noreferrer" aria-label={`Book now: ${name}`} className="btn-green">
        Book now
      </a>
      <Link
        href={`/${slug}`}
        aria-label={`See details: ${name}`}
        className={`font-bold text-lg underline underline-offset-4 decoration-2 decoration-parrot ${light ? 'hover:text-parrot' : 'hover:text-leaf'}`}
      >
        See details
      </Link>
    </div>
  );
};

const Photo = ({ slug, className = '', src }: { slug?: string; className?: string; src?: string }) => (
  <div className={`relative overflow-hidden rounded-3xl ${className}`}>
    <Image
      src={src ?? service(slug!).image}
      alt={src ? '' : service(slug!).alt}
      fill
      sizes="(min-width: 1024px) 620px, 100vw"
      className="object-cover"
    />
  </div>
);

const Price = ({ amount, unit }: { amount: string; unit: string }) => (
  <p className="mt-3 flex flex-wrap items-baseline gap-x-2.5">
    <span className="font-display text-5xl lg:text-6xl font-extrabold tracking-tight text-leaf">{amount}</span>
    <span className="text-xl font-bold">{unit}</span>
  </p>
);

const Ticks = ({ items, light }: { items: string[]; light?: boolean }) => (
  <ul className="mt-6 grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-lg">
    {items.map((item) => (
      <li key={item} className="flex gap-2.5">
        <Check className={`w-6 h-6 mt-0.5 shrink-0 ${light ? 'text-parrot' : 'text-leaf'}`} /> {item}
      </li>
    ))}
  </ul>
);

const CARPET_SIZES = [
  ['6 x 9 ft', '54 sq ft', 'Rs. 1,350'],
  ['8 x 10 ft', '80 sq ft', 'Rs. 2,000'],
  ['10 x 12 ft', '120 sq ft', 'Rs. 3,000'],
];

const REPAIRS = [
  { name: 'Electrician', text: 'Electrical work for homes and offices', Icon: Zap },
  { name: 'Plumbing', text: 'Plumbing work for homes and offices', Icon: Wrench },
  { name: 'Painting', text: 'Painting for homes and offices', Icon: PaintRoller },
];

const PESTS = [
  { name: 'Pest control', text: 'For homes and offices', Icon: Bug },
  { name: 'Bed bugs treatment', text: 'Khatmal in beds and furniture', Icon: BedDouble },
];

const HEADING = 'text-4xl lg:text-5xl';

export const ServiceSections = () => (
  <>
    <nav id="services" aria-label="Jump to a service" className="wrap mt-8 lg:mt-12">
      <ul className="flex lg:flex-wrap lg:justify-center gap-2.5 overflow-x-auto -mx-5 px-5 sm:-mx-8 sm:px-8 py-1 [scrollbar-width:none]">
        {JUMP_LINKS.map(([label, id]) => (
          <li key={id}>
            <a href={`#${id}`} className="block whitespace-nowrap rounded-full bg-fog hover:bg-navy hover:text-white px-5 py-3 font-bold transition-colors">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>

    {/* Sofa: wide photo with the rate card over it */}
    <section id="sofa-cleaning" className="wrap py-14 lg:py-24">
      <div className="relative lg:h-[36rem]">
        <Photo src="/images/green-sofa-living-room.jpg" className="h-72 lg:h-full lg:w-[72%]" />
        <div className="relative lg:absolute lg:right-0 lg:top-1/2 lg:-translate-y-1/2 lg:w-[30rem] mx-3 lg:mx-0 -mt-14 lg:mt-0 rounded-3xl bg-white border border-line p-6 lg:p-10 shadow-[0_18px_40px_-18px_rgb(6_23_53/0.35)]">
          <h2 className={HEADING}>Sofa cleaning</h2>
          <Price amount="Rs. 350" unit="per seat" />
          <p className="mt-4 text-lg text-slate">{service('sofa-cleaning').intro}</p>
          <Actions slug="sofa-cleaning" />
        </div>
      </div>
    </section>

    {/* Carpet: rate worked out for common sizes */}
    <section id="carpet-cleaning" className="bg-fog">
      <div className="wrap py-16 lg:py-24 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <h2 className={HEADING}>Carpet cleaning</h2>
          <Price amount="Rs. 25" unit="per sq ft" />
          <table className="mt-6 w-full text-lg">
            <caption className="sr-only">Carpet cleaning price by size</caption>
            <tbody>
              {CARPET_SIZES.map(([size, area, price]) => (
                <tr key={size} className="border-t border-line last:border-b">
                  <th scope="row" className="py-3 text-left font-bold">{size}</th>
                  <td className="py-3 text-slate">{area}</td>
                  <td className="py-3 text-right font-bold">{price}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <Actions slug="carpet-cleaning" />
        </div>
        <Photo slug="carpet-cleaning" className="h-64 lg:h-[30rem] order-first lg:order-none" />
      </div>
    </section>

    {/* Deep cleaning: full-width photo */}
    <section id="deep-cleaning" className="relative text-white bg-navy overflow-hidden">
      <Image src={service('deep-cleaning').image} alt="" fill sizes="100vw" className="object-cover" />
      <div className="absolute inset-0 bg-linear-to-t lg:bg-linear-to-r from-deep via-deep/90 to-navy/55 lg:to-navy/10" />
      <div className="wrap relative pt-52 pb-16 lg:py-32">
        <div className="max-w-xl">
          <h2 className={HEADING}>Home deep cleaning</h2>
          <p className="mt-3 font-display text-3xl lg:text-4xl font-extrabold text-parrot">From Rs. 8,000</p>
          <Ticks light items={['Kitchen and cabinets', 'Washrooms and tiles', 'Fans and lights', 'Windows and frames', 'Bedrooms and lounge', 'Floor scrubbing']} />
          <Actions slug="deep-cleaning" light />
        </div>
      </div>
    </section>

    {/* House cleaning */}
    <section id="home-cleaning" className="wrap py-16 lg:py-24 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center">
      <Photo slug="home-cleaning" className="h-64 lg:h-[26rem]" />
      <div>
        <h2 className={HEADING}>House cleaning</h2>
        <p className="mt-4 text-lg text-slate">{service('home-cleaning').intro}</p>
        <Actions slug="home-cleaning" />
      </div>
    </section>

    {/* Mattress and curtains: neighbouring panels */}
    <div className="grid lg:grid-cols-2">
      <section id="mattress-cleaning" className="bg-[#e6f4de] px-5 sm:px-8 py-14 lg:p-16">
        <Photo slug="mattress-cleaning" className="h-56 lg:h-80" />
        <h2 className={`mt-8 ${HEADING}`}>Mattress cleaning</h2>
        <p className="mt-4 text-lg text-slate">Sweat marks, dust and spills cleaned in your own bedroom. Single, double and king size.</p>
        <Actions slug="mattress-cleaning" />
      </section>
      <section id="curtain-cleaning" className="bg-[#e3eaf6] px-5 sm:px-8 py-14 lg:p-16">
        <Photo slug="curtain-cleaning" className="h-56 lg:h-80" />
        <h2 className={`mt-8 ${HEADING}`}>Curtain cleaning</h2>
        <p className="mt-4 text-lg text-slate">Curtains, sheers and blinds, cleaned with a method that suits your fabric.</p>
        <Actions slug="curtain-cleaning" />
      </section>
    </div>

    {/* Offices: corporate panel */}
    <section id="commercial-cleaning" className="bg-linear-to-br from-deep to-[#134089] text-white">
      <div className="wrap py-16 lg:py-28 grid lg:grid-cols-2 gap-10 lg:gap-16 items-center">
        <div>
          <h2 className={HEADING}>
            Office and <span className="text-parrot">commercial cleaning</span>
          </h2>
          <Ticks light items={['Offices', 'Shops', 'Schools', 'Restaurants']} />
          <Actions slug="commercial-cleaning" light />
        </div>
        <div className="relative order-first lg:order-none">
          <Photo slug="commercial-cleaning" className="h-72 lg:h-[26rem]" />
          <p className="absolute inset-x-4 bottom-4 rounded-2xl bg-white/95 text-navy p-4 lg:p-5">
            <span className="block text-lg font-bold">Evening and weekend timing</span>
            <span className="text-slate">We work until 10 PM, all 7 days.</span>
          </p>
        </div>
      </div>
    </section>

    {/* Water tank, solar and car: three outdoor jobs */}
    <div className="wrap py-16 lg:py-24 grid lg:grid-cols-3 gap-12 lg:gap-8">
      {[
        ['water-tank-cleaning', 'We empty, scrub and rinse plastic and cement tanks.'],
        ['solar-panel-cleaning', 'Dust and bird droppings washed off with soft brushes.'],
        ['car-detailing', 'Interior and exterior cleaning in your own driveway.'],
      ].map(([slug, text]) => (
        <section key={slug} id={slug}>
          <Photo slug={slug} className="h-56 lg:h-72" />
          <h2 className="mt-6 text-3xl">{service(slug).name}</h2>
          <p className="mt-2 text-lg text-slate">{text}</p>
          <Actions slug={slug} />
        </section>
      ))}
    </div>

    {/* Repairs */}
    <section id="maintenance" className="bg-fog">
      <div className="wrap py-16 lg:py-24 grid lg:grid-cols-[1fr_1.15fr] gap-10 lg:gap-16 items-center">
        <Photo src="/images/electrician-home-maintenance.jpg" className="h-64 lg:h-[30rem]" />
        <div>
          <h2 className={HEADING}>Home maintenance</h2>
          <AskList items={REPAIRS} />
        </div>
      </div>
    </section>

    {/* Pest control */}
    <section id="pest-control" className="wrap py-16 lg:py-24 grid lg:grid-cols-[1fr_1.4fr] gap-8 lg:gap-16 items-center">
      <div>
        <h2 className={HEADING}>Pest control</h2>
        <p className="mt-4 text-lg text-slate">Tell us what you are seeing and how many rooms are affected.</p>
      </div>
      <AskList items={PESTS} />
    </section>
  </>
);

const AskList = ({ items }: { items: typeof REPAIRS }) => (
  <ul className="mt-6 lg:mt-8 border-b border-line">
    {items.map(({ name, text, Icon }) => (
      <li key={name} className="border-t border-line py-5 flex items-center gap-4">
        <Icon className="w-9 h-9 shrink-0 text-leaf" />
        <div className="flex-1">
          <h3 className="text-xl lg:text-2xl">{name}</h3>
          <p className="text-slate">{text}</p>
        </div>
        <a
          href={quoteLink(name === 'Electrician' ? 'an electrician' : name)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Ask about ${name.toLowerCase()} on WhatsApp`}
          className="shrink-0 rounded-xl bg-navy hover:bg-leaf text-white px-5 py-3 font-bold transition-colors"
        >
          Ask
        </a>
      </li>
    ))}
  </ul>
);
