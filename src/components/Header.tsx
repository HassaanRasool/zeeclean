'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { ChevronDown, Menu, Phone, X } from 'lucide-react';
import { DIVISIONS } from '@/data/services';
import { COMPANY_CONFIG, createWhatsAppLink } from '@/data/companyConfig';

const NAV_LINKS = [
  { label: 'Our work', href: '/projects' },
  { label: 'Reviews', href: '/reviews' },
  { label: 'About us', href: '/about-us' },
  { label: 'Contact us', href: '/contact-us' },
];

export const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-white border-b border-line">
      <div className="wrap h-19 flex items-center justify-between gap-6">
        <Link href="/" onClick={closeMenu}>
          <Image src={COMPANY_CONFIG.logo} alt="Zee Services home" width={480} height={320} sizes="100px" preload className="h-15 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-8 font-bold">
          {/* Opens on hover or keyboard focus. */}
          <div className="group py-6">
            <Link href="/services" className="flex items-center gap-1 hover:text-leaf">
              Services <ChevronDown className="w-4 h-4" />
            </Link>
            <div className="invisible opacity-0 group-hover:visible group-hover:opacity-100 group-focus-within:visible group-focus-within:opacity-100 transition-opacity absolute inset-x-0 top-full bg-white border-y border-line shadow-xl">
              <div className="wrap py-8 grid grid-cols-[1.9fr_1fr_1fr] gap-x-8 gap-y-7">
                {DIVISIONS.map((d, i) => (
                  <div key={d.id} className={i === 0 ? 'row-span-2' : ''}>
                    <Link href={`/services#${d.id}`} className="text-slate font-medium hover:text-leaf">
                      {d.name}
                    </Link>
                    <ul className={i === 0 ? 'mt-2 grid grid-cols-2 gap-x-6' : 'mt-2'}>
                      {d.services.map((s) => (
                        <li key={s.slug}>
                          <Link href={`/${s.slug}`} className="block py-1.5 text-lg hover:text-leaf">
                            {s.name}
                          </Link>
                        </li>
                      ))}
                      {i > 0 &&
                        d.more.slice(0, 3 - d.services.length).map((name) => (
                          <li key={name}>
                            <Link href={`/services#${d.id}`} className="block py-1.5 text-lg hover:text-leaf">
                              {name}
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
            <Link key={link.href} href={link.href} className="hover:text-leaf">
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a href={COMPANY_CONFIG.phoneHref} className="flex items-center gap-2 font-bold hover:text-leaf">
            <Phone className="w-4.5 h-4.5" /> {COMPANY_CONFIG.displayPhone}
          </a>
          <a
            href={createWhatsAppLink('Hi Zee Services! I would like a quote.')}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-xl bg-navy hover:bg-leaf text-white px-5 py-2.5 font-bold transition-colors"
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
        <nav aria-label="Menu" className="lg:hidden absolute inset-x-0 top-full bg-white border-b border-line shadow-xl">
          <ul className="wrap py-3 pb-28 max-h-[calc(100dvh-4.75rem)] overflow-y-auto">
            {DIVISIONS.map((d) => (
              <li key={d.id} className="border-b border-line">
                <details name="services" className="group/menu">
                  <summary className="flex items-center justify-between py-3 text-lg font-bold cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    {d.name}
                    <ChevronDown className="w-5 h-5 text-leaf transition-transform group-open/menu:rotate-180" />
                  </summary>
                  <ul className="pb-3 pl-4 border-l-3 border-parrot mb-3">
                    {d.services.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/${s.slug}`} onClick={closeMenu} className="block py-2.5 text-lg">
                          {s.name}
                        </Link>
                      </li>
                    ))}
                    <li>
                      <Link href={`/services#${d.id}`} onClick={closeMenu} className="block py-2.5 text-lg font-bold text-leaf">
                        See all
                      </Link>
                    </li>
                  </ul>
                </details>
              </li>
            ))}
            {[
              ...NAV_LINKS,
              { label: 'Become a partner', href: '/become-a-partner' },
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
