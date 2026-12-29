import Image from 'next/image';
import { COMPANY_CONFIG } from '@/data/companyConfig';
import { SERVICES, shortName } from '@/data/servicesData';

export const Footer = () => (
  <footer className="bg-fog pt-16 pb-32 lg:pb-12">
    <div className="wrap grid lg:grid-cols-[1fr_1.4fr] gap-12">
      <div className="space-y-5">
        <Image src={COMPANY_CONFIG.logo} alt="Zee Services" width={480} height={320} sizes="140px" className="h-20 w-auto mix-blend-multiply" />
        <p className="text-lg font-bold">{COMPANY_CONFIG.tagline}</p>
        <address className="not-italic text-slate space-y-1.5">
          <p>
            <a href={COMPANY_CONFIG.phoneHref} className="text-xl font-bold text-navy hover:text-leaf">
              {COMPANY_CONFIG.displayPhone}
            </a>
          </p>
          <p>
            <a href={`mailto:${COMPANY_CONFIG.email}`} className="hover:text-leaf">
              {COMPANY_CONFIG.email}
            </a>
          </p>
          <p>Open daily, 9 AM to 10 PM</p>
          <p className="max-w-sm">{COMPANY_CONFIG.address}</p>
        </address>
      </div>
      <nav aria-label="All services">
        <p className="font-display text-xl font-extrabold">Services</p>
        <ul className="mt-3 grid sm:grid-cols-2 gap-x-8">
          {SERVICES.map((s) => (
            <li key={s.id}>
              <a href={`/${s.id}`} className="block py-2 text-slate hover:text-leaf">
                {shortName(s)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-slate">
        © {new Date().getFullYear()} {COMPANY_CONFIG.shortName}, Lahore
      </p>
    </div>
  </footer>
);
