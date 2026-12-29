'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { SERVICE_GROUPS } from '@/data/services';
import { COMPANY_CONFIG, createWhatsAppLink } from '@/data/companyConfig';

const NAV_LINKS = [
  { label: 'About us', href: '/about-us' },
  { label: 'Become a partner', href: '/become-a-partner' },
  { label: 'Contact us', href: '/contact-us' },
];

/** `dark` is for the home page, where the header sits over the photo. */
export const Header = ({ dark }: { dark?: boolean }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navHover = dark ? 'hover:text-parrot' : 'hover:text-leaf';
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className={`sticky top-0 z-50 ${dark ? 'bg-deep/75 backdrop-blur-sm text-white' : 'bg-white border-b border-line'}`}>
      <div className="wrap h-19 flex items-center justify-between gap-6">
        <Link href="/" onClick={closeMenu}>
          <Image src={COMPANY_CONFIG.logo} alt="Zee Services home" width={480} height={320} sizes="100px" preload className={`w-auto ${dark ? 'h-14 rounded-lg bg-white px-2 py-1' : 'h-15'}`} />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-8 font-bold">
          {/* Opens on hover or keyboard focus. */}
          <div className="group py-6">
            <Link href="/services" className={`flex items-center gap-1 ${navHover}`}>
              Services <ChevronDown className="w-4 h-4" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute inset-x-0 top-full bg-white text-navy border-y border-line shadow-xl">
              <div className="wrap py-8 grid grid-cols-4 gap-8">
                {SERVICE_GROUPS.map(({ group, services }) => (
                  <div key={group}>
                    <p className="text-slate font-medium">{group}</p>
                    <ul className="mt-2">
                      {services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/${s.slug}`} className="block py-1.5 text-lg hover:text-leaf">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
          {NAV_LINKS.map((link) => (
            <Link key={link.href} href={link.href} className={navHover}>
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a href={COMPANY_CONFIG.phoneHref} className={`flex items-center gap-2 font-bold ${navHover}`}>
            <Phone className="w-4.5 h-4.5" /> {COMPANY_CONFIG.displayPhone}
          </a>
          <a
            href={createWhatsAppLink('Hi Zee Services! I would like a quote.')}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-xl px-5 py-2.5 font-bold transition-colors ${dark ? 'bg-parrot text-deep hover:bg-white' : 'bg-navy text-white hover:bg-leaf'}`}
          >
            Get a quote
          </a>
        </div>

        <button
          type="button"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
          aria-label="Menu"
          aria-expanded={isMenuOpen}
          className="lg:hidden w-12 h-12 -mr-2.5 grid place-items-center"
        >
          {isMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {isMenuOpen && (
        <nav aria-label="Menu" className="lg:hidden absolute inset-x-0 top-full bg-white text-navy border-b border-line shadow-xl">
          <ul className="wrap py-3 pb-28 max-h-[calc(100dvh-4.75rem)] overflow-y-auto">
            {[
              ...SERVICE_GROUPS.flatMap((g) => g.services).map((s) => ({ label: s.name, href: `/${s.slug}` })),
              { label: 'All services', href: '/services' },
              ...NAV_LINKS,
            ].map((link) => (
              <li key={link.href} className="border-b border-line">
                <Link href={link.href} onClick={closeMenu} className="block py-3 text-lg font-bold">
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
