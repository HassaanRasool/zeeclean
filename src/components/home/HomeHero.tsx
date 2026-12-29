import Image from 'next/image';
import { Phone } from 'lucide-react';
import { quoteLink } from '@/components/layout/PageShell';
import { COMPANY_CONFIG } from '@/data/companyConfig';

/** The photo sits in the same circle and green crescent as the logo, and the section ends in foam. */
export const HomeHero = () => (
  <section className="relative overflow-hidden bg-linear-to-br from-deep via-navy to-[#134089] text-white">
    <div className="wrap pt-9 lg:pt-16 pb-24 lg:pb-52 grid lg:grid-cols-[1.1fr_1fr] gap-8 lg:gap-12 items-center">
      <div>
        <h1 className="text-[2.6rem] sm:text-6xl lg:text-[4rem]">
          Cleaning Services <span className="text-parrot">in Lahore</span>{' '}
          <span className="block mt-2 text-[2rem] sm:text-5xl">for Homes and Offices</span>
        </h1>
        <p className="mt-5 text-lg lg:text-2xl font-medium text-white/90">{COMPANY_CONFIG.tagline}.</p>
        <div className="mt-9 hidden lg:flex gap-3">
          <a href={quoteLink()} target="_blank" rel="noopener noreferrer" className="btn-green">
            Book on WhatsApp
          </a>
          <a href={COMPANY_CONFIG.phoneHref} className="btn border border-white/50 hover:bg-white hover:text-navy">
            <Phone className="w-5 h-5" /> Call {COMPANY_CONFIG.displayPhone}
          </a>
        </div>
      </div>
      <div className="relative mx-auto w-[min(86vw,23rem)] lg:w-full lg:max-w-[30rem] aspect-square">
        <Crescent />
        <div className="absolute inset-[8%] rounded-full overflow-hidden">
          <Image
            src="/images/zee-team-sofa-cleaning-lahore.jpg"
            alt="Zee Services team member in uniform cleaning a white sofa"
            fill
            preload
            sizes="(min-width: 1024px) 420px, 80vw"
            className="object-cover"
          />
        </div>
      </div>
    </div>
    <Foam />
  </section>
);

const Crescent = () => (
  <svg viewBox="0 0 400 400" aria-hidden className="absolute inset-0 w-full h-full">
    <mask id="arc-top">
      <circle cx="200" cy="200" r="199" fill="#fff" />
      <circle cx="211" cy="209" r="190" fill="#000" />
    </mask>
    <mask id="arc-bottom">
      <circle cx="200" cy="200" r="199" fill="#fff" />
      <circle cx="209" cy="187" r="188" fill="#000" />
    </mask>
    <rect width="400" height="215" mask="url(#arc-top)" fill="#fff" />
    <rect y="215" width="400" height="185" mask="url(#arc-bottom)" fill="var(--color-parrot)" />
  </svg>
);

const BUBBLES: [x: number, y: number, r: number][] = [
  [20, 150, 70], [110, 165, 62], [190, 150, 78], [285, 175, 60], [360, 150, 84], [455, 170, 66], [540, 145, 80],
  [630, 172, 64], [705, 150, 82], [800, 172, 62], [880, 148, 80], [975, 170, 66], [1055, 145, 86], [1150, 172, 62],
  [1235, 150, 80], [1330, 168, 68], [1420, 148, 78],
  [246, 78, 13], [276, 52, 6], [598, 74, 11], [752, 38, 7], [776, 58, 13], [1108, 64, 12], [1136, 36, 6],
];

const Foam = () => (
  <svg
    viewBox="0 0 1440 190"
    preserveAspectRatio="xMidYMax slice"
    aria-hidden
    className="absolute inset-x-0 -bottom-px w-full h-20 lg:h-44 fill-white"
  >
    {BUBBLES.map(([x, y, r]) => (
      <circle key={x} cx={x} cy={y} r={r} />
    ))}
  </svg>
);
