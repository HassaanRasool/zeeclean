import Link from 'next/link';
import { HeartPulse, IdCard } from 'lucide-react';
import { createWhatsAppLink } from '@/data/companyConfig';

const ITEMS = [
  { name: 'Healthcare support', text: 'To be provided only through licensed partners.', Icon: HeartPulse },
  { name: 'Membership plans', text: 'Regular care for your home or office.', Icon: IdCard },
];

/** Not bookable yet, so these have no price and their messages are not counted as leads. */
export const ComingSoon = () => (
  <section id="coming-soon" className="bg-linear-to-br from-deep via-navy to-[#134089] text-white">
    <div className="wrap py-16 lg:py-24">
      <h2 className="text-4xl lg:text-5xl">
        Coming <span className="text-parrot">soon</span>
      </h2>
      <ul className="mt-8 lg:mt-10 grid lg:grid-cols-2 gap-4 lg:gap-6">
        {ITEMS.map(({ name, text, Icon }) => (
          <li key={name} className="rounded-3xl border-2 border-dashed border-white/30 p-6 lg:p-8">
            <Icon className="w-9 h-9 text-parrot" />
            <h3 className="mt-4 text-2xl">{name}</h3>
            <p className="mt-2 text-lg text-white/80">
              {text}{' '}
              {name === 'Healthcare support' && (
                <Link href="/healthcare-support" className="underline underline-offset-4 hover:text-parrot">
                  See what we are planning
                </Link>
              )}
            </p>
            <a
              href={createWhatsAppLink(`Hi Zee Services! Please tell me when ${name} starts.`)}
              target="_blank"
              rel="noopener noreferrer"
              data-lead="no"
              className="mt-5 inline-block font-bold underline underline-offset-4 decoration-2 decoration-parrot hover:text-parrot"
            >
              Tell me when it starts
            </a>
          </li>
        ))}
      </ul>
    </div>
  </section>
);
