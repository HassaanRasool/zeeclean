import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { createWhatsAppLink } from '@/data/companyConfig';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata(
  '/become-a-partner',
  'Become a Service Partner in Lahore | Zee Services',
  'Are you a skilled cleaner, electrician, plumber or painter in Lahore? Send your details to Zee Services to discuss working together.'
);

const STEPS = [
  ['Send your details', 'Share your name, skill, experience and the areas you can work in.'],
  ['Talk to us', 'We go through your work, availability and terms with you.'],
  ['Start with a job', 'If both sides agree, we contact you when a suitable job comes in.'],
];

export default function PartnerPage() {
  return (
    <PageShell>
      <PageIntro name="Become a partner" path="/become-a-partner" title="Become a Service Partner in Lahore">
        <p>We would like to hear from skilled people and small teams who do careful work.</p>
      </PageIntro>
      <div className="wrap py-20 lg:py-28 grid lg:grid-cols-2 gap-14 lg:gap-20">
        <section>
          <h2 className="text-3xl lg:text-4xl">Who can join</h2>
          <ul className="mt-5 space-y-3 text-lg text-slate list-disc pl-5 marker:text-leaf">
            <li>Cleaners and cleaning teams</li>
            <li>Electricians</li>
            <li>Plumbers</li>
            <li>Painters</li>
            <li>Pest control operators</li>
          </ul>
        </section>
        <section>
          <h2 className="text-3xl lg:text-4xl">How it works</h2>
          <ol className="mt-5 space-y-6">
            {STEPS.map(([title, text], i) => (
              <li key={title}>
                <h3 className="text-xl">
                  {i + 1}. {title}
                </h3>
                <p className="mt-1 text-lg text-slate">{text}</p>
              </li>
            ))}
          </ol>
          <a
            href={createWhatsAppLink('Hi Zee Services! I want to work with you as a service partner.\n\nName:\nSkill:\nExperience:\nAreas I can work in:')}
            target="_blank"
            rel="noopener noreferrer"
            data-lead="no"
            className="btn-green mt-8"
          >
            Send my details on WhatsApp
          </a>
        </section>
      </div>
    </PageShell>
  );
}
