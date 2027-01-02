import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { createWhatsAppLink } from '@/data/companyConfig';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = {
  ...pageMetadata(
    '/healthcare-support',
    'Healthcare Support (Coming Soon) | Zee Services',
    'Planned healthcare support services from Zee Services in Lahore, to be offered only through licensed partners.'
  ),
  // Not offered yet. Keep out of search until licensed partners are in place.
  robots: { index: false },
};

const PLANNED: { name: string; through: string; items: string[] }[] = [
  {
    name: 'Home healthcare support',
    through: 'Through licensed healthcare professionals',
    items: ['Home nursing', 'Patient care assistance', 'Elderly care support', 'Post-hospitalization care', 'Home healthcare coordination'],
  },
  {
    name: 'Medical equipment and supplies',
    through: 'Through authorized suppliers',
    items: ['Medical equipment', 'Hospital furniture and equipment', 'Wheelchairs and mobility aids', 'Patient beds and accessories', 'Consumables and disposables', 'Diagnostic equipment'],
  },
  {
    name: 'Diagnostic and laboratory coordination',
    through: 'Through licensed laboratories',
    items: ['Test booking coordination', 'Home sample collection', 'Diagnostic service partnerships', 'Report delivery coordination'],
  },
  {
    name: 'Hospital and clinic support',
    through: 'By our team and authorized providers',
    items: ['Hospital and clinic cleaning', 'Healthcare facility maintenance', 'Medical waste management through authorized providers', 'Equipment maintenance coordination', 'Facility hygiene solutions'],
  },
  {
    name: 'Medical staffing and support',
    through: 'Through staffing partners',
    items: ['Qualified nursing staff coordination', 'Caregiver services', 'Healthcare staffing partnerships', 'Medical attendant arrangements'],
  },
];

export default function HealthcarePage() {
  return (
    <PageShell>
      <PageIntro name="Healthcare support" path="/healthcare-support" title="Zee Healthcare & Medical Support Services">
        <p className="text-2xl font-bold text-parrot">Coming soon</p>
        <p className="mt-3">
          These services are planned and cannot be booked yet. They will start only after the required approvals and licensed
          partners are in place.
        </p>
      </PageIntro>
      <div className="wrap py-16 lg:py-24">
        <ul className="grid lg:grid-cols-2 gap-4 lg:gap-6">
          {PLANNED.map(({ name, through, items }) => (
            <li key={name} className="rounded-3xl border border-line p-6 lg:p-8">
              <h2 className="text-2xl">{name}</h2>
              <p className="mt-2 font-bold text-leaf">{through}</p>
              <ul className="mt-4 space-y-2 text-lg text-slate list-disc pl-5">
                {items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
        <p className="mt-10 max-w-3xl text-lg text-slate">
          Zee Services is not a hospital, clinic, laboratory or pharmacy, and does not provide medical diagnosis, treatment or
          prescriptions. In an emergency, call 1122.
        </p>
        <a
          href={createWhatsAppLink('Hi Zee Services! Please tell me when Healthcare support starts.')}
          target="_blank"
          rel="noopener noreferrer"
          data-lead="no"
          className="btn mt-8 bg-navy text-white hover:bg-deep"
        >
          Tell me when it starts
        </a>
      </div>
    </PageShell>
  );
}
