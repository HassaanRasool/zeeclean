'use client';

import React, { useState } from 'react';
import { Calculator, Plus, Minus, MessageCircle, Sparkles, RefreshCw, Info } from 'lucide-react';
import { createWhatsAppLink } from '@/data/companyConfig';

interface QuoteItem {
  id: string;
  name: string;
  unit: string;
  pricePerUnit: number;
  quantity: number;
}

const INITIAL_ITEMS: QuoteItem[] = [
  { id: 'sofa', name: 'Sofa Cleaning', unit: 'Seat', pricePerUnit: 350, quantity: 5 },
  { id: 'sofa-cum', name: 'Sofa Cum Bed', unit: 'Item', pricePerUnit: 1400, quantity: 0 },
  { id: 'dewan', name: 'Dewan / Diwan', unit: 'Item', pricePerUnit: 1000, quantity: 0 },
  { id: 'cushion', name: 'Cushion Cleaning', unit: 'Cushion', pricePerUnit: 50, quantity: 0 },
  { id: 'coffee-chair', name: 'Coffee / Dining Chair', unit: 'Chair', pricePerUnit: 250, quantity: 0 },
  { id: 'chair', name: 'Office / Ergonomic Chairs', unit: 'Chair', pricePerUnit: 400, quantity: 0 },
  { id: 'solar', name: 'Solar Panels', unit: 'Panel', pricePerUnit: 110, quantity: 0 },
  { id: 'curtain-small', name: 'Curtain (Small)', unit: 'Curtain', pricePerUnit: 900, quantity: 0 },
  { id: 'curtain-room', name: 'Curtain (Room Size)', unit: 'Curtain', pricePerUnit: 1400, quantity: 0 },
  { id: 'curtain-large', name: 'Curtain (Large)', unit: 'Curtain', pricePerUnit: 1900, quantity: 0 },
  { id: 'mattress-single', name: 'Mattress / Bed (Single)', unit: 'Bed', pricePerUnit: 1500, quantity: 0 },
  { id: 'mattress-double', name: 'Mattress / Bed (Double)', unit: 'Bed', pricePerUnit: 2000, quantity: 0 },
  { id: 'mattress-king', name: 'Mattress / Bed (King)', unit: 'Bed', pricePerUnit: 2500, quantity: 0 },
  { id: 'carpet', name: 'Carpet Wash', unit: 'sq ft', pricePerUnit: 25, quantity: 0 },
  { id: 'rug', name: 'Rug Wash', unit: 'sq ft', pricePerUnit: 25, quantity: 0 },
  { id: 'car-seat', name: 'Car Seat Cleaning', unit: 'Seat', pricePerUnit: 600, quantity: 0 },
  { id: 'car-detailing-sedan', name: 'Car Detailing (Sedan / Hatchback)', unit: 'Car', pricePerUnit: 5000, quantity: 0 },
  { id: 'car-detailing-suv', name: 'Car Detailing (SUV / 7-Seater)', unit: 'Car', pricePerUnit: 7000, quantity: 0 },
  { id: 'water-tank', name: 'Water Tank Cleaning', unit: 'Tank', pricePerUnit: 2000, quantity: 1 },
];

export const InstantQuoteCalculator: React.FC = () => {
  const [items, setItems] = useState<QuoteItem[]>(INITIAL_ITEMS);

  const updateQuantity = (id: string, delta: number) => {
    setItems((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          const newQty = Math.max(0, item.quantity + delta);
          return { ...item, quantity: newQty };
        }
        return item;
      })
    );
  };

  const selectedItems = items.filter((i) => i.quantity > 0);
  const subtotal = selectedItems.reduce((acc, item) => acc + item.pricePerUnit * item.quantity, 0);
  
  // Combo discount if 2 or more distinct service items selected
  const hasBundleDiscount = selectedItems.length >= 2;
  const discountAmount = hasBundleDiscount ? Math.round(subtotal * 0.1) : 0;
  const grandTotal = subtotal - discountAmount;

  // Format WhatsApp message text
  const generateWhatsAppMessage = () => {
    if (selectedItems.length === 0) {
      return "Hi Zee Cleaning Services! I want to inquire about your prices.";
    }
    let msg = "Hi Zee Cleaning Services! Here is my requested cleaning estimate:\n\n";
    selectedItems.forEach((item) => {
      msg += `• ${item.name}: ${item.quantity} ${item.unit} (Rs. ${item.pricePerUnit * item.quantity})\n`;
    });
    msg += `\nSubtotal: Rs. ${subtotal.toLocaleString()}`;
    if (hasBundleDiscount) {
      msg += `\nBundle Discount (10% OFF): -Rs. ${discountAmount.toLocaleString()}`;
    }
    msg += `\n*Estimated Total: Rs. ${grandTotal.toLocaleString()}*`;
    msg += `\n\n_(Note: Final price may vary slightly based on car model, product variety, size, or material condition.)_\n\nPlease confirm availability for booking!`;
    return msg;
  };

  const whatsappUrl = createWhatsAppLink(generateWhatsAppMessage());

  return (
    <section id="calculator" className="py-20 bg-ink text-white relative overflow-hidden">

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Header */}
        <div className="max-w-3xl space-y-4 mb-10">
          <h2 className="text-5xl sm:text-7xl">
            Work out your price
          </h2>
          <p className="text-mist text-sm">
            Select your items below to get a transparent price quote. Multi-service bundles unlock an automatic <strong className="text-sun">10% OFF discount</strong>!
          </p>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-panel text-mist text-sm font-medium">
            <Info className="w-4 h-4 shrink-0 text-sun" />
            <span>Note: Prices may vary slightly depending on product variety, fabric type, size, or special custom items.</span>
          </div>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Item Selectors */}
          <div className="lg:col-span-7 bg-panel p-6 border border-line backdrop-blur-md space-y-4">
            <div className="flex items-center justify-between border-b border-line pb-3">
              <h3 className="font-bold text-base text-white">Select Items & Quantities</h3>
              <button
                onClick={() => setItems(INITIAL_ITEMS)}
                className="text-sm text-mist hover:text-sun flex items-center gap-1 transition-colors"
              >
                <RefreshCw className="w-3 h-3" /> Reset
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-[480px] overflow-y-auto pr-1">
              {items.map((item) => (
                <div
                  key={item.id}
                  className={`p-3.5 border transition-all flex items-center justify-between ${
                    item.quantity > 0
                      ? 'bg-ink border-sun'
                      : 'bg-ink border-line hover:border-mist'
                  }`}
                >
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-white">{item.name}</p>
                    <p className="text-sm text-sun font-semibold">
                      Rs. {item.pricePerUnit} / {item.unit}
                    </p>
                  </div>

                  {/* Quantity Stepper */}
                  <div className="flex items-center gap-2 bg-ink px-2 py-1 border border-line">
                    <button
                      onClick={() => updateQuantity(item.id, -1)}
                      className="p-1 hover:bg-line text-mist hover:text-white transition-colors"
                      disabled={item.quantity === 0}
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-6 text-center text-sm font-extrabold text-white">
                      {item.quantity}
                    </span>
                    <button
                      onClick={() => updateQuantity(item.id, 1)}
                      className="p-1 hover:bg-line text-mist hover:text-white transition-colors"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Order Summary & WhatsApp CTA */}
          <div className="lg:col-span-5 bg-panel p-6 border border-line space-y-6">
            <div>
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-bold text-lg text-white">Estimate Summary</h3>
                <span className="text-sm bg-ink text-sun px-2.5 py-0.5 rounded-full font-semibold border border-line">
                  {selectedItems.length} Selected
                </span>
              </div>
              <p className="text-sm text-mist">Fixed rate pricing with zero hidden fees.</p>
            </div>

            {/* Itemized List */}
            <div className="space-y-2 border-t border-b border-line py-4 max-h-48 overflow-y-auto">
              {selectedItems.length === 0 ? (
                <p className="text-sm text-mist text-center py-4">No items selected yet. Tap + to add services.</p>
              ) : (
                selectedItems.map((item) => (
                  <div key={item.id} className="flex justify-between text-sm text-mist">
                    <span>{item.name} ({item.quantity} {item.unit})</span>
                    <span className="font-semibold text-white">
                      Rs. {(item.pricePerUnit * item.quantity).toLocaleString()}
                    </span>
                  </div>
                ))
              )}
            </div>

            {/* Calculations */}
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-mist">
                <span>Subtotal</span>
                <span>Rs. {subtotal.toLocaleString()}</span>
              </div>

              {hasBundleDiscount && (
                <div className="flex justify-between text-sun font-semibold bg-ink p-2 border border-line">
                  <span className="flex items-center gap-1 text-sm">
                    <Sparkles className="w-3.5 h-3.5" /> 10% Bundle Discount
                  </span>
                  <span>-Rs. {discountAmount.toLocaleString()}</span>
                </div>
              )}

              <div className="flex justify-between text-lg font-extrabold text-white pt-2 border-t border-line">
                <span>Estimated Total</span>
                <span className="text-sun">Rs. {grandTotal.toLocaleString()}</span>
              </div>
            </div>

            {/* WhatsApp Send Button */}
            <div className="space-y-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full py-4 bg-sun hover:bg-white text-ink font-bold text-sm transition-all flex items-center justify-center gap-2 group"
              >
                <MessageCircle className="w-5 h-5 " />
                <span>Send Estimate to WhatsApp</span>
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
