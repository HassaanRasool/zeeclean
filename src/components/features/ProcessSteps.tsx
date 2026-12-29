const STEPS = [
  { title: 'Choose', desc: 'Pick a service, or add your items in the price calculator.' },
  { title: 'Message us', desc: 'Send it on WhatsApp or call. We confirm the price and time.' },
  { title: 'We clean', desc: 'Our team comes to your door with machines and shampoo.' },
  { title: 'You check', desc: 'Look over the work. Pay only when satisfied.' },
];

export const ProcessSteps = () => (
  <section className="bg-sun text-ink py-16 lg:py-24">
    <div className="max-w-7xl mx-auto px-4 sm:px-6">
      <h2 className="text-5xl sm:text-7xl">How it works</h2>
      <ol className="mt-10 grid sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-8">
        {STEPS.map((step, idx) => (
          <li key={step.title} className="border-t-4 border-ink pt-4">
            <h3 className="font-display text-3xl font-extrabold uppercase">
              {idx + 1}. {step.title}
            </h3>
            <p className="mt-1 text-lg">{step.desc}</p>
          </li>
        ))}
      </ol>
    </div>
  </section>
);
