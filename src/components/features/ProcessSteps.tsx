'use client';

import React from 'react';
import { MessageSquare, Calendar, Sparkles, Smile, ArrowRight } from 'lucide-react';
import { createWhatsAppLink } from '@/data/companyConfig';

const STEPS = [
  {
    num: '01',
    icon: MessageSquare,
    title: 'Select Service & Quote',
    desc: 'Browse our 11 services or use the Quote Calculator. Click WhatsApp to share your requirements.'
  },
  {
    num: '02',
    icon: Calendar,
    title: 'Instant Confirmation',
    desc: 'Get immediate time slot confirmation and fixed pricing from our friendly support team.'
  },
  {
    num: '03',
    icon: Sparkles,
    title: 'Eco-Friendly Deep Wash',
    desc: 'Our uniformed technicians arrive with high-power extraction gear & germicidal shampoos.'
  },
  {
    num: '04',
    icon: Smile,
    title: 'Quality Check & Enjoy',
    desc: 'Inspect your refreshed, spot-free items with zero stress. Pay only when satisfied!'
  }
];

export const ProcessSteps: React.FC = () => {
  return (
    <section className="py-20 bg-white border-y border-slate-100 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            Simple & Transparent
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            How Our Service Works in 4 Easy Steps
          </h2>
          <p className="text-slate-600 text-sm">
            Book your cleaning session in less than 60 seconds directly through WhatsApp.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {STEPS.map((step, idx) => {
            const Icon = step.icon;
            return (
              <div
                key={idx}
                className="relative bg-slate-50 p-6 rounded-3xl border border-slate-200/60 flex flex-col justify-between space-y-4 hover:border-teal-500/50 transition-all"
              >
                <div className="flex items-center justify-between">
                  <div className="w-12 h-12 rounded-2xl bg-teal-600 text-white flex items-center justify-center font-bold shadow-md shadow-teal-600/20">
                    <Icon className="w-6 h-6" />
                  </div>
                  <span className="text-3xl font-black text-slate-300">{step.num}</span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-bold text-base text-slate-900">{step.title}</h3>
                  <p className="text-xs text-slate-600 leading-relaxed">{step.desc}</p>
                </div>

                {idx < STEPS.length - 1 && (
                  <div className="hidden lg:block absolute -right-4 top-1/2 -translate-y-1/2 z-10 text-slate-300">
                    <ArrowRight className="w-6 h-6" />
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-12 text-center">
          <a
            href={createWhatsAppLink("Hi Zee Cleaning Services! I want to book an appointment now.")}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-sm shadow-xl shadow-emerald-600/30 transition-all transform hover:scale-105"
          >
            <span>Book Your Slot on WhatsApp</span>
            <ArrowRight className="w-4 h-4" />
          </a>
        </div>

      </div>
    </section>
  );
};
