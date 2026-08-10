'use client';

import React, { useState, useRef, useCallback } from 'react';
import { BEFORE_AFTER_ITEMS } from '@/data/servicesData';
import { Sparkles, SlidersHorizontal, ArrowLeftRight, MessageCircle } from 'lucide-react';
import { createWhatsAppLink } from '@/data/companyConfig';

export const BeforeAfterSlider: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isDragging, setIsDragging] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const activeItem = BEFORE_AFTER_ITEMS[selectedIndex];

  const handleMove = useCallback((clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let percentage = (x / rect.width) * 100;
    if (percentage < 5) percentage = 5;
    if (percentage > 95) percentage = 95;
    setSliderPosition(percentage);
  }, []);

  const handleTouchMove = (e: React.TouchEvent) => {
    if (e.touches[0]) handleMove(e.touches[0].clientX);
  };

  const handleMouseMove = (e: React.MouseEvent) => {
    if (isDragging) handleMove(e.clientX);
  };

  return (
    <section id="before-after" className="py-20 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-100 text-cyan-800 text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" /> Real Transformation Showcase
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900">
            Drag to Reveal Squeaky Clean Results
          </h2>
          <p className="text-slate-600 text-sm">
            Slide the handle left and right to compare dirty vs sanitized condition for our key cleaning services.
          </p>
        </div>

        {/* Category Selector Tabs */}
        <div className="flex flex-wrap items-center justify-center gap-2 mb-10">
          {BEFORE_AFTER_ITEMS.map((item, idx) => (
            <button
              key={idx}
              onClick={() => {
                setSelectedIndex(idx);
                setSliderPosition(50);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                selectedIndex === idx
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {item.category}
            </button>
          ))}
        </div>

        {/* Main Interactive Comparison Slider Container */}
        <div className="max-w-4xl mx-auto">
          <div className="bg-slate-900 rounded-3xl p-4 sm:p-6 shadow-2xl border border-slate-800 space-y-4">
            
            {/* Title Bar */}
            <div className="flex flex-col sm:flex-row justify-between items-center text-white gap-2 px-2">
              <div>
                <h3 className="font-bold text-lg text-teal-400">{activeItem.title}</h3>
                <p className="text-xs text-slate-400">{activeItem.subtitle}</p>
              </div>
              <div className="flex items-center gap-2 text-xs font-semibold text-slate-300 bg-slate-800 px-3 py-1.5 rounded-full border border-slate-700">
                <SlidersHorizontal className="w-3.5 h-3.5 text-teal-400" />
                <span>Drag Slider Handle</span>
              </div>
            </div>

            {/* Image Slider Wrapper */}
            <div 
              ref={containerRef}
              onMouseDown={() => setIsDragging(true)}
              onMouseUp={() => setIsDragging(false)}
              onMouseLeave={() => setIsDragging(false)}
              onMouseMove={handleMouseMove}
              onTouchMove={handleTouchMove}
              className="relative h-[320px] sm:h-[450px] w-full rounded-2xl overflow-hidden cursor-ew-resize select-none touch-none border border-slate-800"
            >
              {/* After Image (Background - Full width) */}
              <img
                src={activeItem.after}
                alt="After Cleaning"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-emerald-600/90 text-white px-3 py-1 rounded-full text-xs font-extrabold shadow-md backdrop-blur-sm">
                AFTER (CLEAN)
              </div>

              {/* Before Image (Clipped overlay) */}
              <div
                className="absolute inset-0 h-full overflow-hidden"
                style={{ width: `${sliderPosition}%` }}
              >
                <img
                  src={activeItem.before}
                  alt="Before Cleaning"
                  className="absolute inset-0 w-full h-full object-cover max-w-none"
                  style={{ width: containerRef.current ? `${containerRef.current.clientWidth}px` : '100%' }}
                />
                <div className="absolute top-4 left-4 bg-red-600/90 text-white px-3 py-1 rounded-full text-xs font-extrabold shadow-md backdrop-blur-sm">
                  BEFORE (DIRTY)
                </div>
              </div>

              {/* Draggable Divider Handle Line */}
              <div
                className="absolute top-0 bottom-0 w-1 bg-white shadow-2xl z-20 flex items-center justify-center"
                style={{ left: `calc(${sliderPosition}% - 2px)` }}
              >
                <div className="w-10 h-10 rounded-full bg-white text-slate-900 shadow-2xl flex items-center justify-center border-2 border-teal-500 font-bold">
                  <ArrowLeftRight className="w-4 h-4 text-teal-700" />
                </div>
              </div>

            </div>

            {/* Bottom Callout */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2 px-2 text-xs text-slate-300">
              <p>Want your home to look like this? Book our professional crew today!</p>
              <a
                href={createWhatsAppLink(`Hi Zee Cleaning Services! I saw your Before/After results for ${activeItem.category} and want to book a slot.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold rounded-xl flex items-center gap-1.5 shrink-0"
              >
                <MessageCircle className="w-3.5 h-3.5 fill-white" />
                <span>Book This Transformation</span>
              </a>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
