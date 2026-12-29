import { COMPANY_CONFIG } from '@/data/companyConfig';
import { SERVICES, shortName } from '@/data/servicesData';

export const Footer = () => (
  <footer className="bg-panel pt-14 pb-28 lg:pb-12">
    <div className="max-w-7xl mx-auto px-4 sm:px-6 grid lg:grid-cols-[1fr_1.4fr] gap-12">
      <div className="space-y-5">
        <img src={COMPANY_CONFIG.logo} alt="Zee Services" className="h-16 w-auto bg-white rounded-lg px-3 py-2" />
        <address className="not-italic text-lg text-mist space-y-1">
          <p>
            <a href={COMPANY_CONFIG.phoneHref} className="text-2xl font-bold text-white hover:text-sun">
              {COMPANY_CONFIG.displayPhone}
            </a>
          </p>
          <p>
            <a href={`mailto:${COMPANY_CONFIG.email}`} className="hover:text-white">
              {COMPANY_CONFIG.email}
            </a>
          </p>
          <p>{COMPANY_CONFIG.operatingHours}</p>
          <p className="max-w-sm">{COMPANY_CONFIG.address}</p>
        </address>
      </div>
      <nav aria-label="All services">
        <ul className="grid sm:grid-cols-2 gap-x-8">
          {SERVICES.map((s) => (
            <li key={s.id} className="border-t border-line">
              <a href={`/${s.id}`} className="block py-3 text-lg font-semibold hover:text-sun">
                {shortName(s)}
              </a>
            </li>
          ))}
        </ul>
      </nav>
      <p className="text-mist">
        © {new Date().getFullYear()} {COMPANY_CONFIG.shortName}, Lahore
      </p>
    </div>
  </footer>
);
