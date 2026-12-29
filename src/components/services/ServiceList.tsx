import Image from 'next/image';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES, SERVICES } from '@/data/servicesData';

export const ServiceList = () => (
  <section id="services" className="py-20 bg-white scroll-mt-20">
    <div className="max-w-6xl mx-auto px-4 sm:px-6">
      <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight">What we clean</h2>
      <p className="mt-4 text-lg text-slate-600">
        Tap a service for its price, what is included and booking. Prices can change with size and condition.
      </p>

      <div className="mt-12 grid lg:grid-cols-2 gap-x-16 gap-y-12 items-start">
        {CATEGORIES.filter((c) => c.id !== 'all').map((category) => (
          <div key={category.id}>
            <h3 className="font-bold text-leaf border-b-2 border-slate-900 pb-3">{category.label}</h3>
            <ul>
              {SERVICES.filter((s) => s.category === category.id).map((s) => (
                <li key={s.id} className="border-b border-slate-200">
                  <a href={`/${s.id}`} className="group flex items-center gap-4 py-4">
                    <Image
                      src={s.image}
                      alt=""
                      width={160}
                      height={160}
                      className="w-16 h-16 rounded-lg object-cover shrink-0"
                    />
                    <span className="flex-1 min-w-0">
                      <span className="block text-lg font-bold leading-snug group-hover:underline">{s.title}</span>
                      <span className="block text-slate-600">{s.startingPrice}</span>
                    </span>
                    <ArrowRight className="w-5 h-5 text-leaf shrink-0 transition-transform group-hover:translate-x-1" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  </section>
);
