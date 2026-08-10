'use client';

import React from 'react';
import { ShieldCheck, Sparkles, Zap, Award, ThumbsUp, HeartHandshake } from 'lucide-react';

const FEATURES = [
  {
    icon: ShieldCheck,
    title: 'Hospital-Grade Safe Chemicals',
    desc: 'Non-toxic, bio-degradable shampoos safe for children, pets, allergy sufferers, and delicate fabrics.'
  },
  {
    icon: Zap,
    title: 'High-Power Extraction Machinery',
    desc: 'Industrial 3-stage hot water injection & vacuum extraction for 95% moisture removal and rapid 2-hour dry time.'
  },
  {
    icon: Award,
    title: 'Verified & Certified Technicians',
    desc: 'Background-checked, uniform-clad professional staff trained in carpet, upholstery, and water tank safety protocols.'
  },
  {
    icon: ThumbsUp,
    title: '100% Satisfaction Guarantee',
    desc: 'If you are not completely delighted with your cleaning, we re-clean the area free of charge.'
  },
  {
    icon: Sparkles,
    title: 'Transparent Fixed Pricing',
    desc: 'Zero hidden travel charges or surprise fees. Get direct WhatsApp quotes before service begins.'
  },
  {
    icon: HeartHandshake,
    title: '24/7 Rapid Customer Support',
    desc: 'Instant WhatsApp assistance, flexible weekend scheduling, and emergency water tank cleaning availability.'
  }
];

export const WhyChooseUs: React.FC = () => {
  return (
    <section id="why-us" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100 text-teal-800 text-xs font-bold uppercase tracking-wider">
            Why Zee Cleaning Services
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            The Gold Standard in Hygienic & Eco-Friendly Cleaning
          </h2>
          <p className="text-slate-600 text-sm">
            We combine high-tech machinery, organic disinfectants, and trained professionals to deliver unmatched results.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {FEATURES.map((item, idx) => {
            const IconComponent = item.icon;
            return (
              <div
                key={idx}
                className="bg-white p-6 rounded-3xl border border-slate-200/80 shadow-md hover:shadow-xl transition-all duration-300 group hover:-translate-y-1"
              >
                <div className="w-12 h-12 rounded-2xl bg-teal-500/10 text-teal-600 flex items-center justify-center mb-5 group-hover:bg-teal-600 group-hover:text-white transition-colors">
                  <IconComponent className="w-6 h-6" />
                </div>
                <h3 className="font-bold text-lg text-slate-900 mb-2">{item.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed">{item.desc}</p>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
