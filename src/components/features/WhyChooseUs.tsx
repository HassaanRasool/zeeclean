const FEATURES = [
  {
    title: 'Safe shampoos',
    desc: 'Non-toxic, bio-degradable shampoos safe for children, pets, allergy sufferers and delicate fabrics.',
  },
  {
    title: 'Strong machines',
    desc: 'Hot water injection and vacuum extraction pull the dirt out and leave fabric nearly dry.',
  },
  {
    title: 'Trained team',
    desc: 'Background-checked, uniformed staff trained in carpet, upholstery and water tank work.',
  },
  {
    title: 'Free re-clean',
    desc: 'If you are not happy with the cleaning, we clean the area again free of charge.',
  },
  {
    title: 'Clear prices',
    desc: 'No hidden travel charges. You get the price on WhatsApp before work begins.',
  },
  {
    title: 'Open every day',
    desc: 'Call or message from 9 AM to 10 PM, weekends included.',
  },
];

export const WhyChooseUs = () => (
  <section id="why-us" className="py-16 lg:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <h2 className="text-5xl sm:text-7xl">Why Zee Services</h2>
      <dl className="mt-10 grid md:grid-cols-2 lg:grid-cols-3 gap-x-10">
        {FEATURES.map((item) => (
          <div key={item.title} className="border-t border-line py-6">
            <dt className="font-display text-3xl font-extrabold uppercase text-sun">{item.title}</dt>
            <dd className="mt-1 text-lg text-mist">{item.desc}</dd>
          </div>
        ))}
      </dl>
    </div>
  </section>
);
