'use client';

import React from 'react';
import { ServiceItem } from '@/data/servicesData';
import { X, CheckCircle2, Clock, ShieldCheck, Sparkles, MessageCircle, ArrowRight } from 'lucide-react';
import { createWhatsAppLink } from '@/data/companyConfig';

interface ServiceModalProps {
  service: ServiceItem | null;
  onClose: () => void;
}

export const ServiceModal: React.FC<ServiceModalProps> = ({ service, onClose }) => {
  if (!service) return null;

  const whatsappUrl = createWhatsAppLink(service.whatsappMessage);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in">
      <div 
        className="bg-white w-full max-w-3xl max-h-[90vh] rounded-3xl overflow-hidden shadow-2xl border border-slate-200 flex flex-col animate-in zoom-in-95 duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        
        {/* Header Image */}
        <div className="relative h-48 sm:h-60 overflow-hidden bg-slate-900 shrink-0">
          <img
            src={service.afterImage}
            alt={service.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-transparent" />
          
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-slate-900/80 hover:bg-slate-900 text-white flex items-center justify-center backdrop-blur-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-6 right-6 text-white space-y-1">
            <span className="px-3 py-1 rounded-full bg-teal-500/90 text-white text-[11px] font-bold">
              {service.categoryLabel}
            </span>
            <h2 className="text-2xl sm:text-3xl font-extrabold">{service.title}</h2>
          </div>
        </div>

        {/* Scrollable Content Body */}
        <div className="p-6 sm:p-8 overflow-y-auto space-y-6 flex-1">
          
          {/* Summary & Price Banner */}
          <div className="bg-teal-50 p-4 rounded-2xl border border-teal-100 space-y-2">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <span className="text-xs text-teal-800 font-medium">Estimated Time:</span>
                <p className="text-sm font-bold text-slate-800 flex items-center gap-1.5">
                  <Clock className="w-4 h-4 text-teal-600" /> {service.estimatedTime}
                </p>
              </div>
              <div className="sm:text-right">
                <span className="text-xs text-teal-800 font-medium">Starting Price:</span>
                <p className="text-xl font-black text-teal-700">{service.startingPrice}</p>
              </div>
            </div>
            <p className="text-[11px] text-amber-700 font-medium pt-1 border-t border-teal-200/60">
              * Note: Final price may vary slightly based on vehicle model, car size, product variety, or material condition.
            </p>
          </div>

          {/* Description */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-2">Service Overview</h3>
            <p className="text-sm text-slate-700 leading-relaxed font-normal">{service.fullDescription}</p>
          </div>

          {/* Key Inclusions */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">What's Included</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {service.inclusions.map((item, idx) => (
                <div key={idx} className="flex items-center gap-2 text-xs text-slate-700 bg-slate-50 p-2.5 rounded-xl border border-slate-200/60">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Detailed Cleaning Process */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-3">Step-by-Step Process</h3>
            <div className="space-y-3">
              {service.process.map((p, idx) => (
                <div key={idx} className="flex items-start gap-3 text-xs">
                  <div className="w-6 h-6 rounded-full bg-teal-600 text-white font-bold flex items-center justify-center shrink-0 text-[11px]">
                    {idx + 1}
                  </div>
                  <div>
                    <h4 className="font-bold text-slate-800">{p.title}</h4>
                    <p className="text-slate-500 leading-normal">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Modal Footer CTA */}
        <div className="p-4 sm:p-6 bg-slate-50 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4 shrink-0">
          <div className="flex items-center gap-2 text-xs text-slate-500">
            <ShieldCheck className="w-4 h-4 text-teal-600" />
            <span>Non-Toxic & 100% Satisfaction Guaranteed</span>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-md flex items-center justify-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-white" />
            <span>Book This Service on WhatsApp</span>
          </a>
        </div>

      </div>
    </div>
  );
};
