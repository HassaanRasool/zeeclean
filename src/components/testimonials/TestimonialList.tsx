import { TESTIMONIALS } from '@/data/servicesData';

export const TestimonialList = () => (
  <section id="reviews" className="bg-panel py-16 lg:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <h2 className="text-5xl sm:text-7xl">What our customers say</h2>
      <ul className="mt-10 grid lg:grid-cols-2 gap-x-14 gap-y-10">
        {TESTIMONIALS.map((t) => (
          <li key={t.id}>
            <blockquote className="text-xl leading-relaxed">&ldquo;{t.comment}&rdquo;</blockquote>
            <p className="mt-3 text-mist">
              <span className="font-bold text-sun">{t.name}</span>, {t.city}
            </p>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
