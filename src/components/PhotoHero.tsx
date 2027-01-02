import Image from 'next/image';
import { Phone } from 'lucide-react';
import { COMPANY_CONFIG } from '@/data/companyConfig';

interface PhotoHeroProps {
  image?: string;
  alt?: string;
  /** Shown in the same frame when there is no photo. */
  icon?: React.ReactNode;
  /** Small note on the photo, e.g. when it is not a real place. */
  caption?: string;
  whatsappUrl: string;
  title: React.ReactNode;
  breadcrumbs?: React.ReactNode;
  children: React.ReactNode;
}

/** The photo runs to the screen edge behind a green arc taken from the logo. */
export const PhotoHero = ({ image, alt = '', icon, caption, whatsappUrl, title, breadcrumbs, children }: PhotoHeroProps) => (
  <section className="relative overflow-hidden bg-linear-to-br from-deep via-navy to-[#134089] text-white">
    <div className="wrap relative lg:min-h-[38rem] pt-8 pb-10 lg:pt-14 lg:pb-40 flex flex-col justify-center">
      <div className="lg:w-[52%]">
        {breadcrumbs}
        <h1 className="text-[2.6rem] sm:text-6xl">{title}</h1>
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
    </div>
    <div className="relative h-80 lg:absolute lg:inset-y-0 lg:right-0 lg:h-auto lg:w-[43%]">
      <div className="absolute inset-0 bg-parrot rounded-t-[50%_5rem] lg:rounded-none lg:rounded-l-[9rem_50%]" />
      <div className="absolute inset-0 top-2.5 lg:top-0 lg:left-3.5 overflow-hidden rounded-t-[50%_5rem] lg:rounded-none lg:rounded-l-[9rem_50%]">
        {image ? (
          <Image src={image} alt={alt} fill preload sizes="(min-width: 1024px) 45vw, 100vw" className="object-cover" />
        ) : (
          <div className="h-full grid place-items-center pb-12 lg:pb-24 bg-linear-to-br from-[#1a51ab] to-navy">{icon}</div>
        )}
        {caption && (
          <p className="absolute right-3 bottom-14 lg:right-5 lg:bottom-24 rounded-full bg-deep/80 px-3 py-1 text-xs text-white">
            {caption}
          </p>
        )}
      </div>
    </div>
  </section>
);
