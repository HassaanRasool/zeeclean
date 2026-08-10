'use client';

import React, { useState, useEffect } from 'react';
import { TESTIMONIALS } from '@/data/servicesData';
import { Star, ChevronLeft, ChevronRight, Quote, CheckCircle2 } from 'lucide-react';

export const TestimonialSlider: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev === TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  useEffect(() => {
    const timer = setInterval(() => {
      nextSlide();
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const current = TESTIMONIALS[currentIndex];

  return (
    <section id="reviews" className="py-20 bg-slate-900 text-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30 text-xs font-bold uppercase tracking-wider">
            Verified Customer Reviews
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white">
            Loved by 15,000+ Homeowners & Businesses
          </h2>
          <p className="text-slate-400 text-sm">
            Read authentic feedback from clients who trusted Zee Cleaning Services for sofa, carpet, water tank, and solar panel cleaning.
          </p>
        </div>

        {/* Carousel Container */}
        <div className="max-w-4xl mx-auto relative">
          <div className="bg-slate-800/90 rounded-3xl p-8 sm:p-12 border border-slate-700/80 shadow-2xl relative">
            <Quote className="w-12 h-12 text-teal-500/20 absolute top-6 right-8 pointer-events-none" />

            <div className="space-y-6">
              {/* Star Rating */}
              <div className="flex items-center gap-1">
                {[...Array(current.rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-amber-400 text-amber-400" />
                ))}
              </div>

              {/* Review Text */}
              <p className="text-lg sm:text-xl font-medium text-slate-100 leading-relaxed italic">
                "{current.comment}"
              </p>

              {/* Author Details */}
              <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-t border-slate-700/80 pt-6 gap-4">
                <div>
                  <h4 className="font-bold text-base text-white flex items-center gap-2">
                    <span>{current.name}</span>
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-2 py-0.5 rounded-full border border-emerald-500/30 flex items-center gap-1 font-semibold">
                      <CheckCircle2 className="w-3 h-3 text-emerald-400" /> Verified Customer
                    </span>
                  </h4>
                  <p className="text-xs text-slate-400">
                    {current.role} • <span className="text-teal-400 font-medium">{current.city}</span>
                  </p>
                </div>

                <div className="text-right">
                  <span className="text-xs bg-slate-700/80 px-3 py-1 rounded-full text-slate-300 border border-slate-600">
                    Service: {current.serviceUsed}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center justify-between mt-6 px-4">
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`w-3 h-3 rounded-full transition-all ${
                    currentIndex === idx ? 'bg-teal-400 w-8' : 'bg-slate-700 hover:bg-slate-600'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors"
                aria-label="Previous Review"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                className="p-3 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-colors"
                aria-label="Next Review"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
