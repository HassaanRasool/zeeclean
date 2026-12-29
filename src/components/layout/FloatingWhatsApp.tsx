'use client';

import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';
import { createWhatsAppLink } from '@/data/companyConfig';

export const FloatingWhatsApp: React.FC<{ showGreeting?: boolean }> = ({ showGreeting = true }) => {
  const [showTooltip, setShowTooltip] = useState(showGreeting);

  const whatsappUrl = createWhatsAppLink(
    "Hi Zee Cleaning Services! I am visiting your website and would like to ask a quick question."
  );

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-2 group">
      
      {/* Floating Greeting Card Tooltip */}
      {showTooltip && (
        <div className="bg-white text-slate-800 p-3.5 rounded-2xl shadow-2xl border border-slate-200 text-xs font-semibold max-w-xs flex items-center justify-between gap-3 animate-bounce">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span>Online now! Need a quick cleaning quote?</span>
          </div>
          <button
            onClick={() => setShowTooltip(false)}
            className="text-slate-400 hover:text-slate-700"
            aria-label="Close message"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Floating Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white flex items-center justify-center shadow-2xl hover:scale-110 transition-all duration-300 animate-pulse-glow"
        aria-label="Contact us on WhatsApp"
      >
        <MessageCircle className="w-8 h-8 fill-white" />
      </a>
    </div>
  );
};
