'use client';

import React, { useState } from 'react';
import { Search, Sparkles, MessageCircle, ShieldCheck, Star, Award, ArrowRight, CheckCircle2 } from 'lucide-react';
import { COMPANY_CONFIG, createWhatsAppLink } from '@/data/companyConfig';
import { SERVICES } from '@/data/servicesData';

interface HeroProps {
  onSearchService?: (query: string) => void;
}

export const Hero: React.FC<HeroProps> = ({ onSearchService }) => {
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (onSearchService && searchQuery.trim()) {
      onSearchService(searchQuery.trim());
      const servicesElem = document.getElementById('services');
      if (servicesElem) servicesElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const heroWhatsAppUrl = createWhatsAppLink(
    "Hi Zee Cleaning Services! I visited your website and would like an instant price estimate & availability."
  );

  return (
    <section id="hero" className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden bg-gradient-to-b from-teal-900/10 via-cyan-900/5 to-white">
      {/* Background Glow Orbs */}
      <div className="absolute top-20 left-1/4 w-96 h-96 bg-teal-400/15 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-10 right-10 w-80 h-80 bg-cyan-500/15 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Headline & Search */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            {/* Top Badge */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-teal-50 border border-teal-200 text-teal-700 text-xs font-semibold shadow-sm">
              <Sparkles className="w-4 h-4 text-teal-600 animate-spin" style={{ animationDuration: '6s' }} />
              <span>#1 Premium Eco-Friendly Cleaning Company</span>
            </div>

            {/* Main Title */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-slate-900 tracking-tight leading-[1.15]">
              Spotless Cleanliness for Your <span className="bg-gradient-to-r from-teal-600 via-emerald-600 to-cyan-600 bg-clip-text text-transparent">Home & Business</span>
            </h1>

            {/* Subtitle */}
            <p className="text-lg text-slate-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Specialized deep cleaning for <strong className="text-slate-800 font-semibold">Sofas, Water Tanks, Carpets, Curtains, Mattresses, Cars & Solar Panels</strong> using non-toxic chemicals and high-power extraction machinery.
            </p>

            {/* Quick Service Search Bar */}
            <form 
              onSubmit={handleSearchSubmit} 
              className="max-w-xl mx-auto lg:mx-0 relative flex items-center bg-white p-2 rounded-2xl shadow-xl shadow-teal-900/5 border border-slate-200"
            >
              <Search className="w-5 h-5 text-slate-400 ml-3" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search service e.g. Sofa, Water Tank, Solar..."
                className="w-full px-3 py-2 text-sm text-slate-800 bg-transparent focus:outline-none placeholder:text-slate-400 font-medium"
              />
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-teal-600 hover:bg-teal-700 text-white font-semibold text-sm transition-all shadow-md flex items-center gap-1.5 shrink-0"
              >
                <span>Find Service</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Direct CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full sm:w-auto px-7 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-base shadow-xl shadow-emerald-600/30 hover:shadow-2xl hover:shadow-emerald-600/40 transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3 group animate-pulse-glow"
              >
                <MessageCircle className="w-6 h-6 fill-white" />
                <span>Instant WhatsApp Quote</span>
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </a>

              <a
                href="#calculator"
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-white hover:bg-slate-50 text-slate-800 font-bold text-base border border-slate-200 shadow-md hover:shadow-lg transition-all text-center"
              >
                Calculate Price
              </a>
            </div>

            {/* Quick Service Chips */}
            <div className="pt-2 flex flex-wrap items-center justify-center lg:justify-start gap-2 text-xs text-slate-600">
              <span className="font-semibold text-slate-400">Popular:</span>
              {SERVICES.filter(s => s.popular).slice(0, 4).map(s => (
                <a
                  key={s.id}
                  href="#services"
                  onClick={() => onSearchService && onSearchService(s.title)}
                  className="px-3 py-1 rounded-full bg-slate-100 hover:bg-teal-50 hover:text-teal-700 font-medium transition-colors border border-slate-200/60"
                >
                  {s.title}
                </a>
              ))}
            </div>

            {/* Trust Highlights */}
            <div className="pt-4 grid grid-cols-3 gap-4 border-t border-slate-200/80 max-w-lg mx-auto lg:mx-0">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-teal-600 shrink-0" />
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">100% Guaranteed</p>
                  <p className="text-[10px] text-slate-500">Satisfaction or re-clean</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-amber-500 fill-amber-500 shrink-0" />
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">4.9 / 5 Rating</p>
                  <p className="text-[10px] text-slate-500">15k+ Happy Clients</p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <Award className="w-5 h-5 text-cyan-600 shrink-0" />
                <div className="text-left">
                  <p className="text-xs font-bold text-slate-900">Verified Staff</p>
                  <p className="text-[10px] text-slate-500">Background Checked</p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Feature Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Main Visual Image Card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl border-4 border-white">
                <img
                  src="https://images.unsplash.com/photo-1581578731548-c64695cc6952?auto=format&fit=crop&q=80&w=800"
                  alt="Zee Cleaning Professional Team"
                  className="w-full h-[420px] object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-900/20 to-transparent" />
                
                {/* Image Overlay Text */}
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-2">
                  <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/90 text-white text-xs font-bold backdrop-blur-sm">
                    <CheckCircle2 className="w-3.5 h-3.5" />
                    <span>Active Team On Duty</span>
                  </div>
                  <h3 className="text-xl font-bold">Hospital-Grade Disinfection & Deep Steam Washing</h3>
                  <p className="text-xs text-slate-200">Doorstep service across Lahore & nearby regions.</p>
                </div>
              </div>

              {/* Floating Stat Card 1 */}
              <div className="absolute -top-6 -left-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3 animate-float">
                <div className="w-12 h-12 rounded-xl bg-teal-500/10 flex items-center justify-center text-teal-600 font-bold text-xl">
                  ⚡
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">Fast Arrival</p>
                  <p className="text-sm font-extrabold text-slate-900">30 Min Response</p>
                </div>
              </div>

              {/* Floating Stat Card 2 */}
              <div className="absolute -bottom-6 -right-6 bg-white p-4 rounded-2xl shadow-xl border border-slate-100 hidden sm:flex items-center gap-3 animate-float" style={{ animationDelay: '2s' }}>
                <div className="w-12 h-12 rounded-xl bg-emerald-500/10 flex items-center justify-center text-emerald-600">
                  <MessageCircle className="w-6 h-6 fill-emerald-600/20" />
                </div>
                <div>
                  <p className="text-xs font-semibold text-slate-500">WhatsApp Booking</p>
                  <p className="text-sm font-extrabold text-emerald-600">Instant Confirmation</p>
                </div>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
};
