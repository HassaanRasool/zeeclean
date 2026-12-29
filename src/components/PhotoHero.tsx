import Image from 'next/image';
import { Phone } from 'lucide-react';
import { LahoreTitle } from '@/components/PageIntro';
import { COMPANY_CONFIG } from '@/data/companyConfig';

interface PhotoHeroProps {
  image: string;
  alt: string;
  whatsappUrl: string;
  title: string;
  breadcrumbs?: React.ReactNode;
  children: React.ReactNode;
}

export const PhotoHero = ({ image, alt, whatsappUrl, title, breadcrumbs, children }: PhotoHeroProps) => (
  <section className="bg-navy text-white">
    <div className="wrap pt-8 lg:pt-14 pb-28 lg:pb-36 grid lg:grid-cols-[1.15fr_1fr] gap-10 lg:gap-16 items-center">
      <div>
        {breadcrumbs}
        <h1 className="text-[2.65rem] sm:text-6xl">
          <LahoreTitle text={title} />
        </h1>
        <div className="mt-5 max-w-lg text-lg lg:text-xl text-white/85 space-y-3">{children}</div>
        <div className="mt-8 hidden lg:flex gap-3">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="btn-green">
            Book on WhatsApp
          </a>
          <a href={COMPANY_CONFIG.phoneHref} className="btn border border-white/50 hover:bg-white hover:text-navy">
            <Phone className="w-5 h-5" /> Call {COMPANY_CONFIG.displayPhone}
          </a>
        </div>
      </div>
      <div className="relative aspect-[5/4] lg:aspect-square rounded-3xl overflow-hidden">
        <Image src={image} alt={alt} fill preload sizes="(min-width: 1024px) 500px, 100vw" className="object-cover object-top" />
      </div>
    </div>
  </section>
);
