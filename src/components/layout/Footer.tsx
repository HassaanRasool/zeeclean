import Image from 'next/image';
import Link from 'next/link';
import { COMPANY_CONFIG } from '@/data/companyConfig';
import { DIVISIONS } from '@/data/services';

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
          <p>{COMPANY_CONFIG.hours}</p>
          <p className="max-w-sm">{COMPANY_CONFIG.address}</p>
        </address>
      </div>
      <nav aria-label="Footer" className="grid grid-cols-2 lg:grid-cols-3 gap-x-6 gap-y-8">
        <FooterList title="Cleaning" links={DIVISIONS[0].services.map((s) => [s.name, `/${s.slug}`])} />
        <FooterList title="More services" links={DIVISIONS.slice(1).map((d) => [d.name, `/services#${d.id}`])} />
        <FooterList title="Company" links={COMPANY_LINKS} />
      </nav>
      <p className="text-slate">
        © {new Date().getFullYear()} {COMPANY_CONFIG.name}, Lahore
      </p>
    </div>
  </footer>
);

const COMPANY_LINKS: [string, string][] = [
  ['About us', '/about-us'],
  ['All services', '/services'],
  ['Our work', '/projects'],
  ['Reviews', '/reviews'],
  ['Contact us', '/contact-us'],
  ['Become a partner', '/become-a-partner'],
  ['Privacy policy', '/privacy-policy'],
];

const FooterList = ({ title, links }: { title: string; links: [string, string][] }) => (
  <div>
    <p className="font-display text-lg font-extrabold leading-tight">{title}</p>
    <ul className="mt-2">
      {links.map(([name, href]) => (
        <li key={href}>
          <Link href={href} className="block py-1.5 text-slate hover:text-leaf">
            {name}
          </Link>
        </li>
      ))}
    </ul>
  </div>
);
