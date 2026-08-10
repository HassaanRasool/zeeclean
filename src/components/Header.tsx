'use client';

import React, { useState, useEffect } from 'react';
import { Phone, Clock, MapPin, Menu, X, Sparkles, MessageCircle, ChevronDown } from 'lucide-react';
import { COMPANY_CONFIG, createWhatsAppLink } from '@/data/companyConfig';
import { SERVICES } from '@/data/servicesData';

interface HeaderProps {
  onSelectService?: (serviceId: string) => void;
}

export const Header: React.FC<HeaderProps> = ({ onSelectService }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isServicesDropdownOpen, setIsServicesDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero' },
    { label: 'Services', href: '#services' },
    { label: 'Before & After', href: '#before-after' },
    { label: 'Quote Calculator', href: '#calculator' },
    { label: 'Why Us', href: '#why-us' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'FAQ', href: '#faq' },
  ];

  const generalWhatsAppUrl = createWhatsAppLink(
    "Hi Zee Cleaning Services! I would like to inquire about your cleaning services and book an appointment."
  );

  return (
    <header className="w-full fixed top-0 left-0 z-50 transition-all duration-300">
      {/* Top Announcement & Contact Bar */}
      <div className="bg-slate-900 text-slate-200 text-xs py-2 px-4 border-b border-slate-800">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-2">
          <div className="flex flex-wrap items-center justify-center sm:justify-start gap-4">
            <a 
              href={`tel:${COMPANY_CONFIG.whatsappNumber}`} 
              className="flex items-center gap-1.5 hover:text-teal-400 transition-colors"
            >
              <Phone className="w-3.5 h-3.5 text-teal-400" />
              <span>{COMPANY_CONFIG.displayPhone}</span>
            </a>
            <span className="hidden md:inline text-slate-600">|</span>
            <div className="hidden md:flex items-center gap-1.5 text-slate-300">
              <Clock className="w-3.5 h-3.5 text-teal-400" />
              <span>{COMPANY_CONFIG.operatingHours}</span>
            </div>
            <span className="hidden md:inline text-slate-600">|</span>
            <div className="hidden lg:flex items-center gap-1.5 text-slate-300">
              <MapPin className="w-3.5 h-3.5 text-teal-400" />
              <span>Lahore & Surrounding Areas</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="inline-flex items-center px-2 py-0.5 rounded-full text-[10px] font-semibold bg-teal-500/20 text-teal-300 border border-teal-500/30">
              ⚡ 24/7 WhatsApp Quick Response
            </span>
            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 font-medium text-emerald-400 hover:text-emerald-300 transition-colors"
            >
              <MessageCircle className="w-3.5 h-3.5 text-emerald-400 fill-emerald-400/20" />
              <span>Chat Now</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav 
        className={`w-full transition-all duration-300 ${
          isScrolled 
            ? 'bg-white/95 backdrop-blur-md shadow-md py-3 border-b border-slate-100' 
            : 'bg-white/90 backdrop-blur-sm py-4 border-b border-slate-100'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex items-center justify-between">
          {/* Logo */}
          <a href="#hero" className="flex items-center gap-2.5 group">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-md shadow-teal-500/20 group-hover:scale-105 transition-transform">
              <Sparkles className="w-5 h-5 text-white" />
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-slate-900 flex items-center gap-1">
                ZEE <span className="text-teal-600">CLEANING</span>
              </span>
              <p className="text-[10px] font-medium text-slate-500 uppercase tracking-wider -mt-1">
                Professional Services
              </p>
            </div>
          </a>

          {/* Desktop Nav Items */}
          <div className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-700">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="hover:text-teal-600 transition-colors relative py-1 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-0 after:h-0.5 after:bg-teal-600 hover:after:w-full after:transition-all"
              >
                {link.label}
              </a>
            ))}

            {/* Quick Services Dropdown */}
            <div className="relative group">
              <button 
                onClick={() => setIsServicesDropdownOpen(!isServicesDropdownOpen)}
                onMouseEnter={() => setIsServicesDropdownOpen(true)}
                className="flex items-center gap-1 hover:text-teal-600 py-1"
              >
                All 11 Services
                <ChevronDown className="w-4 h-4 transition-transform group-hover:rotate-180" />
              </button>

              {/* Dropdown Menu */}
              <div 
                onMouseLeave={() => setIsServicesDropdownOpen(false)}
                className={`absolute top-full left-1/2 -translate-x-1/2 mt-2 w-72 bg-white rounded-2xl shadow-xl border border-slate-100 p-3 grid grid-cols-1 gap-1 transition-all duration-200 origin-top ${
                  isServicesDropdownOpen ? 'opacity-100 scale-100 visible' : 'opacity-0 scale-95 invisible'
                }`}
              >
                <div className="px-3 py-1.5 text-xs font-bold text-teal-700 uppercase tracking-wider bg-teal-50 rounded-lg mb-1">
                  Select Service
                </div>
                {SERVICES.map((service) => (
                  <a
                    key={service.id}
                    href="#services"
                    onClick={() => {
                      setIsServicesDropdownOpen(false);
                      if (onSelectService) onSelectService(service.id);
                    }}
                    className="px-3 py-2 text-xs font-medium text-slate-700 hover:bg-teal-50 hover:text-teal-700 rounded-lg transition-colors flex items-center justify-between group/item"
                  >
                    <span>{service.title}</span>
                    <span className="text-[10px] text-slate-400 group-hover/item:text-teal-600 font-normal">
                      {service.startingPrice}
                    </span>
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* CTA Buttons */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href={`tel:${COMPANY_CONFIG.whatsappNumber}`}
              className="px-4 py-2 rounded-xl border border-slate-300 text-slate-700 hover:border-teal-600 hover:text-teal-600 font-semibold text-sm transition-colors flex items-center gap-2"
            >
              <Phone className="w-4 h-4 text-teal-600" />
              <span>Call Us</span>
            </a>

            <a
              href={generalWhatsAppUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-semibold text-sm shadow-md shadow-emerald-600/30 hover:shadow-lg hover:shadow-emerald-600/40 transition-all flex items-center gap-2"
            >
              <MessageCircle className="w-4 h-4 fill-white" />
              <span>WhatsApp Booking</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="lg:hidden p-2 text-slate-700 hover:text-teal-600 rounded-xl hover:bg-slate-100 transition-colors"
            aria-label="Toggle Navigation"
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Navigation Drawer */}
        {isMobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-slate-200 px-6 py-5 space-y-4 shadow-xl animate-in slide-in-from-top">
            <div className="flex flex-col space-y-3 font-medium text-slate-800">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="py-1.5 hover:text-teal-600 transition-colors text-base"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="pt-3 border-t border-slate-100">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Popular Services</p>
              <div className="grid grid-cols-1 gap-1.5 max-h-48 overflow-y-auto pr-1">
                {SERVICES.map((s) => (
                  <a
                    key={s.id}
                    href="#services"
                    onClick={() => {
                      setIsMobileMenuOpen(false);
                      if (onSelectService) onSelectService(s.id);
                    }}
                    className="text-xs py-1.5 text-slate-600 hover:text-teal-600 flex justify-between"
                  >
                    <span>{s.title}</span>
                    <span className="font-semibold text-teal-600">{s.startingPrice}</span>
                  </a>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-100 flex flex-col gap-2">
              <a
                href={generalWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-3 rounded-xl bg-emerald-600 text-white font-semibold text-center shadow-md flex items-center justify-center gap-2"
              >
                <MessageCircle className="w-5 h-5 fill-white" />
                <span>Book via WhatsApp Now</span>
              </a>
              <a
                href={`tel:${COMPANY_CONFIG.whatsappNumber}`}
                className="w-full py-2.5 rounded-xl border border-slate-300 text-slate-700 font-semibold text-center flex items-center justify-center gap-2"
              >
                <Phone className="w-4 h-4 text-teal-600" />
                <span>Call {COMPANY_CONFIG.displayPhone}</span>
              </a>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
};
