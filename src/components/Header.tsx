'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { COMPANY_CONFIG, createWhatsAppLink } from '@/data/companyConfig';
import { SERVICES, shortName } from '@/data/servicesData';

const NAV_LINKS = [
  { label: 'Services', href: '/#services' },
  { label: 'Price calculator', href: '/#calculator' },
  { label: 'Why us', href: '/#why-us' },
  { label: 'Reviews', href: '/#reviews' },
  { label: 'Questions', href: '/#faq' },
];

export const Header = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const closeMenu = () => setIsMenuOpen(false);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-300 ${isScrolled || isMenuOpen ? 'bg-ink' : 'bg-linear-to-b from-ink/80 to-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between gap-4">
        <Link href="/" onClick={closeMenu}>
          <img src={COMPANY_CONFIG.logo} alt="Zee Services home" className="h-12 w-auto bg-white rounded-lg px-2 py-1.5" />
        </Link>

        <nav aria-label="Main" className="hidden lg:flex gap-7 text-lg font-semibold">
          {NAV_LINKS.map((link) => (
            <a key={link.href} href={link.href} className="hover:text-sun">
              {link.label}
            </a>
          ))}
        </nav>

        <a
          href={createWhatsAppLink('Hi Zee Services! I would like to book a cleaning service.')}
          target="_blank"
          rel="noopener noreferrer"
          className="hidden lg:block px-6 py-2.5 bg-sun hover:bg-white text-ink font-display text-xl font-bold uppercase"
        >
          WhatsApp
        </a>

        <div className="lg:hidden flex items-center gap-2">
          <span className="px-3.5 py-2 rounded-full bg-ink/80 text-[0.95rem] font-semibold">Daily 9 AM - 10 PM</span>
          <button
            type="button"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            aria-label="Menu"
            aria-expanded={isMenuOpen}
            className="w-11 h-11 grid place-items-center rounded-full bg-ink/80"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {isMenuOpen && (
        <nav
          aria-label="Menu"
          className="lg:hidden h-[calc(100dvh-4.5rem)] overflow-y-auto bg-ink px-4 sm:px-6 pt-4 pb-28"
        >
          <ul>
            {SERVICES.map((s) => (
              <li key={s.id} className="border-t border-line">
                <a
                  href={`/${s.id}`}
                  className="block py-2.5 font-display text-3xl font-extrabold uppercase leading-none"
                >
                  {shortName(s)}
                </a>
              </li>
            ))}
          </ul>
          <ul className="mt-6 grid grid-cols-2 gap-x-6">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href} onClick={closeMenu} className="block py-2.5 text-lg font-semibold text-sun">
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
