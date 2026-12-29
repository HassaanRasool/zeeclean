import Image from 'next/image';
import { COMPANY_CONFIG } from '@/data/companyConfig';

interface PhotoHeroProps {
  image: string;
  alt: string;
  whatsappUrl: string;
  title: React.ReactNode;
  children: React.ReactNode;
}

export const PhotoHero = ({ image, alt, whatsappUrl, title, children }: PhotoHeroProps) => (
  <section id="hero" className="relative min-h-svh lg:min-h-[46rem] flex items-end lg:items-center overflow-hidden">
    <div className="absolute inset-0 lg:left-[38%]">
      <Image src={image} alt={alt} fill preload sizes="(min-width: 1024px) 62vw, 130vw" className="object-cover object-top" />
      <div className="absolute inset-0 bg-linear-to-b from-ink/20 via-ink/30 to-ink lg:bg-linear-to-r lg:from-ink lg:via-ink/10 lg:to-ink/20" />
    </div>
    <div className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 pt-40 lg:pt-28 pb-24 lg:pb-16">
      <h1 className="text-[min(5.3rem,21.5vw)] sm:text-8xl lg:text-[8.5rem] tracking-tight">{title}</h1>
      <div className="mt-5 max-w-xl text-lg lg:text-xl text-mist space-y-3">{children}</div>
      <div className="hidden lg:flex gap-3 mt-8 font-display text-2xl font-bold uppercase">
        <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="px-8 py-4 bg-sun hover:bg-white text-ink">
          Book on WhatsApp
        </a>
        <a href={COMPANY_CONFIG.phoneHref} className="px-8 py-4 bg-white hover:bg-sun text-ink">
          Call {COMPANY_CONFIG.displayPhone}
        </a>
      </div>
    </div>
  </section>
);
