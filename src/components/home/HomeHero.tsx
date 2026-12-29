import Image from 'next/image';
import { HeroQuoteForm } from '@/components/home/HeroQuoteForm';
import { COMPANY_CONFIG } from '@/data/companyConfig';

/** Starts under the see-through header, so it is pulled up by the header's height. */
export const HomeHero = () => (
  <section className="relative -mt-19 bg-deep text-white">
    <Image src="/images/office-commercial-cleaning.jpg" alt="" fill preload sizes="100vw" className="object-cover" />
    <div className="absolute inset-0 bg-linear-to-r from-deep/90 via-deep/75 to-deep/50" />
    <div className="wrap relative pt-32 pb-16 lg:pt-44 lg:pb-28 grid lg:grid-cols-[1.05fr_1fr] gap-12 lg:gap-14 items-center">
      <div>
        <p className="font-bold text-parrot">{COMPANY_CONFIG.tagline}</p>
        <h1 className="mt-4 text-[2.6rem] sm:text-6xl">
          Cleaning Services in Lahore <span className="text-parrot">for Homes and Offices.</span>
        </h1>
        <p className="mt-6 max-w-lg text-lg lg:text-xl text-pretty text-white/90">
          Sofas, carpets, mattresses, full homes and workplaces. One team and one number, every day from 9 AM to 10 PM.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <a href="#quote" className="btn-green">
            Get a quote
          </a>
          <a href="#services" className="btn border border-white/50 hover:bg-white hover:text-navy">
            View services
          </a>
        </div>
      </div>
      <HeroQuoteForm />
    </div>
  </section>
);
