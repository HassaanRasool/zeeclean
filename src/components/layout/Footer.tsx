'use client';

import React from 'react';
import { COMPANY_CONFIG, createWhatsAppLink } from '@/data/companyConfig';
import { SERVICES } from '@/data/servicesData';
import { Phone, Mail, MapPin, Clock, Sparkles, MessageCircle, Heart } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 text-slate-300 pt-16 pb-8 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 space-y-12">
        
        {/* Main Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-teal-600 to-cyan-500 flex items-center justify-center text-white shadow-md">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-xl font-black text-white tracking-tight">
                  ZEE <span className="text-teal-400">CLEANING</span>
                </span>
                <p className="text-[10px] text-slate-400 uppercase tracking-widest -mt-1">
                  Services
                </p>
              </div>
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              Your trusted partner for eco-friendly sofa, carpet, water tank, curtain, mattress, car detailing, commercial deep cleaning, and solar panel sanitation. Fast doorstep arrival across Lahore & surrounding regions.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={createWhatsAppLink("Hi Zee Cleaning Services! I am reaching out from your website.")}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold flex items-center gap-2 transition-colors"
              >
                <MessageCircle className="w-4 h-4 fill-white" />
                <span>WhatsApp Us</span>
              </a>

              <a
                href={`tel:${COMPANY_CONFIG.whatsappNumber}`}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-xl text-xs font-bold border border-slate-700 flex items-center gap-2 transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-teal-400" />
                <span>Call Directly</span>
              </a>
            </div>
          </div>

          {/* Quick Links to Services */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-teal-500 pl-2">
              Our 11 Services
            </h4>
            <ul className="space-y-2 text-xs">
              {SERVICES.map((s) => (
                <li key={s.id}>
                  <a href="#services" className="hover:text-teal-400 transition-colors">
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Coverage Areas */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-teal-500 pl-2">
              Coverage Areas
            </h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>• Defense Housing Authority (DHA)</li>
              <li>• Gulberg I, II, III</li>
              <li>• Bahria Town & Overseas Enclave</li>
              <li>• Model Town & Garden Town</li>
              <li>• Askari 1 to 11</li>
              <li>• Johar Town & Wapda Town</li>
              <li>• Cantt & Commercial Hubs</li>
              <li>• Nearby Industrial Estates</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4 border-l-2 border-teal-500 pl-2">
              Contact Info
            </h4>
            <div className="space-y-3 text-xs text-slate-400">
              <div className="flex items-start gap-2.5">
                <MapPin className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                <span>{COMPANY_CONFIG.address}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{COMPANY_CONFIG.displayPhone}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{COMPANY_CONFIG.email}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Clock className="w-4 h-4 text-teal-400 shrink-0" />
                <span>{COMPANY_CONFIG.operatingHours}</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright */}
        <div className="pt-8 border-t border-slate-800 text-center text-xs text-slate-500 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} {COMPANY_CONFIG.name}. All Rights Reserved.</p>
          <p className="flex items-center gap-1 justify-center">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500" />
            <span>for a Squeaky Clean Community</span>
          </p>
        </div>

      </div>
    </footer>
  );
};
