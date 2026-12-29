'use client';

import React, { useState, useMemo } from 'react';
import { 
  CATEGORIES, 
  SERVICES, 
  ServiceItem 
} from '@/data/servicesData';
import { 
  Sofa, 
  Armchair, 
  Layers, 
  Blinds, 
  Bed, 
  Droplets, 
  Container, 
  Sparkles, 
  Car, 
  Building2, 
  Sun,
  CheckCircle, 
  Clock, 
  ArrowRight, 
  MessageCircle,
  Eye,
  Star,
  Info
} from 'lucide-react';
import { createWhatsAppLink } from '@/data/companyConfig';

interface ServiceTabsProps {
  onOpenModal: (service: ServiceItem) => void;
  filterQuery?: string;
}

// Icon mapping helper
const renderServiceIcon = (iconName: string) => {
  const props = { className: "w-6 h-6 text-teal-600" };
  switch (iconName) {
    case 'Sofa': return <Sofa {...props} />;
    case 'Armchair': return <Armchair {...props} />;
    case 'Layers': return <Layers {...props} />;
    case 'Blinds': return <Blinds {...props} />;
    case 'Bed': return <Bed {...props} />;
    case 'Droplets': return <Droplets {...props} />;
    case 'Container': return <Container {...props} />;
    case 'Sparkles': return <Sparkles {...props} />;
    case 'Car': return <Car {...props} />;
    case 'Building2': return <Building2 {...props} />;
    case 'Sun': return <Sun {...props} />;
    default: return <Sparkles {...props} />;
  }
};

export const ServiceTabs: React.FC<ServiceTabsProps> = ({ onOpenModal, filterQuery = '' }) => {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchFilter, setSearchFilter] = useState<string>('');

  const effectiveQuery = filterQuery || searchFilter;

  // Filter services based on active tab and search query
  const filteredServices = useMemo(() => {
    return SERVICES.filter((service) => {
      const matchesCategory = activeCategory === 'all' || service.category === activeCategory;
      const matchesSearch = !effectiveQuery || 
        service.title.toLowerCase().includes(effectiveQuery.toLowerCase()) ||
        service.shortDescription.toLowerCase().includes(effectiveQuery.toLowerCase()) ||
        service.inclusions.some(inc => inc.toLowerCase().includes(effectiveQuery.toLowerCase()));
      
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, effectiveQuery]);

  return (
    <section id="services" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-100/80 text-teal-800 text-xs font-bold uppercase tracking-wider">
            <span>Our 11 Core Cleaning Services</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Tailored Professional Solutions For Every Cleaning Need
          </h2>
          <p className="text-base text-slate-600">
            Click on any service to view inclusions, process, and price estimates. Get direct assistance via WhatsApp in seconds.
          </p>

          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-amber-50 border border-amber-200 text-amber-800 text-xs font-semibold max-w-2xl mx-auto text-center shadow-sm">
            <Info className="w-4 h-4 shrink-0 text-amber-600" />
            <span>Note: Prices may vary slightly depending on product variety, fabric material, size, or special custom items.</span>
          </div>
        </div>

        {/* CSS Animated Tabs Header */}
        <div className="flex flex-wrap items-center justify-center gap-2 p-1.5 bg-white rounded-2xl shadow-md border border-slate-200/80 max-w-4xl mx-auto mb-10 overflow-x-auto">
          {CATEGORIES.map((cat) => {
            const isActive = activeCategory === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`relative px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition-all duration-300 whitespace-nowrap ${
                  isActive 
                    ? 'text-white bg-teal-600 shadow-md shadow-teal-600/30' 
                    : 'text-slate-600 hover:text-teal-700 hover:bg-slate-100'
                }`}
              >
                {cat.label}
                {isActive && (
                  <span className="absolute bottom-0 left-0 right-0 h-1 bg-cyan-300 rounded-full animate-tab-slide" />
                )}
              </button>
            );
          })}
        </div>

        {/* Quick Filter Info */}
        {effectiveQuery && (
          <div className="text-center mb-6">
            <span className="text-xs text-slate-500 bg-white px-3 py-1 rounded-full border border-slate-200 shadow-sm">
              Showing results for: <strong className="text-teal-700">"{effectiveQuery}"</strong> ({filteredServices.length} found)
              <button 
                onClick={() => setSearchFilter('')} 
                className="ml-2 text-slate-400 hover:text-slate-700 font-bold"
              >
                ✕ Clear
              </button>
            </span>
          </div>
        )}

        {/* Services Grid */}
        {filteredServices.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-3xl border border-slate-200 shadow-sm">
            <p className="text-slate-500 font-semibold text-base mb-2">No matching services found.</p>
            <p className="text-slate-400 text-xs mb-4">Try searching for Sofa, Carpet, Water Tank, or Deep Cleaning.</p>
            <button
              onClick={() => { setActiveCategory('all'); setSearchFilter(''); }}
              className="px-4 py-2 bg-teal-600 text-white rounded-xl text-xs font-semibold"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredServices.map((service) => {
              const whatsappUrl = createWhatsAppLink(service.whatsappMessage);
              
              return (
                <div 
                  key={service.id}
                  className="bg-white rounded-3xl overflow-hidden border border-slate-200/80 shadow-md hover:shadow-2xl transition-all duration-300 flex flex-col group hover:-translate-y-1.5"
                >
                  {/* Card Image Header */}
                  <div className="relative h-52 overflow-hidden bg-slate-100">
                    <img 
                      src={service.beforeImage} 
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-slate-950/20 to-transparent" />
                    
                    {/* Category & Badge */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/90 backdrop-blur-md text-slate-800 text-[11px] font-bold shadow-sm">
                        {service.categoryLabel}
                      </span>
                      {service.popular && (
                        <span className="px-3 py-1 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white text-[10px] font-extrabold uppercase tracking-wider shadow-md flex items-center gap-1">
                          <Star className="w-3 h-3 fill-white" /> Popular
                        </span>
                      )}
                    </div>

                    {/* Service Title & Icon Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                      <div className="flex items-center gap-2.5">
                        <div className="w-10 h-10 rounded-xl bg-white/90 backdrop-blur-md flex items-center justify-center shadow-md">
                          {renderServiceIcon(service.iconName)}
                        </div>
                        <div>
                          <h3 className="font-bold text-lg leading-snug drop-shadow-sm">
                            <a href={`/${service.id}`} className="hover:underline">{service.title}</a>
                          </h3>
                          <span className="text-xs text-teal-300 font-medium flex items-center gap-1">
                            <Clock className="w-3 h-3" /> {service.estimatedTime}
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6 flex-1 flex flex-col justify-between space-y-4">
                    <p className="text-xs text-slate-600 leading-relaxed font-normal">
                      {service.shortDescription}
                    </p>

                    {/* Key Features */}
                    <div className="space-y-1.5 pt-2 border-t border-slate-100">
                      {service.features.slice(0, 3).map((feat, idx) => (
                        <div key={idx} className="flex items-center gap-2 text-xs text-slate-700">
                          <CheckCircle className="w-3.5 h-3.5 text-teal-600 shrink-0" />
                          <span className="line-clamp-1">{feat}</span>
                        </div>
                      ))}
                    </div>

                    {/* Price & Action Buttons */}
                    <div className="pt-4 border-t border-slate-100 space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">Est. Starting Price</span>
                        <span className="text-base font-extrabold text-teal-700">{service.startingPrice}</span>
                      </div>

                      <div className="grid grid-cols-2 gap-2">
                        <button
                          onClick={() => onOpenModal(service)}
                          className="w-full py-2.5 px-3 rounded-xl border border-slate-300 hover:border-teal-600 text-slate-700 hover:text-teal-700 font-bold text-xs transition-colors flex items-center justify-center gap-1.5"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>View Details</span>
                        </button>

                        <a
                          href={whatsappUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="w-full py-2.5 px-3 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs shadow-md shadow-emerald-600/20 transition-all flex items-center justify-center gap-1.5 group/wa"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-white" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>

                  </div>
                </div>
              );
            })}
          </div>
        )}

        {/* WhatsApp Help Banner at bottom of services */}
        <div className="mt-16 bg-gradient-to-r from-slate-900 to-teal-950 rounded-3xl p-8 text-white flex flex-col md:flex-row items-center justify-between gap-6 shadow-2xl">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-bold">Need a Custom Package or Multiple Services?</h3>
            <p className="text-xs text-slate-300 max-w-xl">
              Get an instant discounted quote for combining Sofa + Carpet + Water Tank or Commercial Cleaning on WhatsApp.
            </p>
          </div>
          <a
            href={createWhatsAppLink("Hi Zee Cleaning Services! I have a custom cleaning requirement. Can you provide a special discount package?")}
            target="_blank"
            rel="noopener noreferrer"
            className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-sm shadow-lg flex items-center gap-2 shrink-0 transition-transform hover:scale-105"
          >
            <MessageCircle className="w-5 h-5 fill-white" />
            <span>Chat for Custom Discount</span>
          </a>
        </div>

      </div>
    </section>
  );
};
