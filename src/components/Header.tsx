'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { COMPANY_CONFIG, createWhatsAppLink } from '@/data/companyConfig';

const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'About us', href: '/#about' },
  { label: 'How to book', href: '/#booking' },
  { label: 'Questions', href: '/#faq' },
  { label: 'Contact', href: '/#contact' },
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

        <nav aria-label="Main" className="hidden lg:flex gap-8 font-bold">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-leaf">
              {link.label}
            </a>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-6">
          <a href={COMPANY_CONFIG.phoneHref} className="flex items-center gap-2 font-bold hover:text-leaf">
            <Phone className="w-4.5 h-4.5" /> 0327 1770370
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
          <ul className="wrap py-3">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu} className="block py-3.5 text-xl font-bold">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </header>
  );
};
