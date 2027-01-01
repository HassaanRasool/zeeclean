import { Camera } from 'lucide-react';
import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { QuoteSection } from '@/components/lead/QuoteSection';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = {
  ...pageMetadata('/projects', 'Our Work in Lahore | Zee Services', 'Photos of completed jobs by Zee Services in Lahore.'),
  robots: { index: false },
};

const JOBS = ['Sofa cleaning', 'Carpet cleaning', 'Deep cleaning', 'Water tank cleaning'];

/** Preview layout. Replace the placeholders with the owner's own job photos before this goes live. */
export default function ProjectsPage() {
  return (
    <PageShell>
      <PageIntro name="Our work" path="/projects" title="Our Work in Lahore">
        <p>Photos from real jobs, before and after.</p>
      </PageIntro>
      <ul className="wrap py-16 lg:py-24 grid lg:grid-cols-2 gap-10">
        {JOBS.map((job) => (
          <li key={job}>
            <div className="grid grid-cols-2 gap-2.5">
              {['Before', 'After'].map((label) => (
                <div key={label} className="aspect-square rounded-2xl border-2 border-dashed border-line bg-fog p-3 flex flex-col items-center justify-center text-center">
                  <Camera className="w-8 h-8 text-leaf" />
                  <p className="mt-3 font-bold">{label}</p>
                  <p className="text-slate">Aap ki asli tasveer</p>
                </div>
              ))}
            </div>
            <h2 className="mt-4 text-2xl">{job}</h2>
            <p className="mt-1 text-lg text-slate">Ilaqa aur tareekh</p>
          </li>
        ))}
      </ul>
      <QuoteSection />
    </PageShell>
  );
}
