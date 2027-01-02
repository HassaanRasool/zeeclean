import { PageIntro } from '@/components/PageIntro';
import { PageShell } from '@/components/layout/PageShell';
import { COMPANY_CONFIG } from '@/data/companyConfig';
import { pageMetadata } from '@/lib/pageMetadata';

export const metadata = pageMetadata('/privacy-policy', 'Privacy Policy | Zee Services', 'What Zee Services does with the details you share on this website.');

const PARTS = [
  ['What you share with us', 'Your name, phone number, area and the service you need, when you send our form, WhatsApp us or call. The form opens WhatsApp, and nothing reaches us until you press send there.'],
  ['How we use it', 'To give you a price, arrange the visit and answer your questions.'],
  ['Visitor numbers', 'We use Google Analytics to count visits and taps on the WhatsApp, call and form buttons. It uses cookies.'],
  ['Your choice', `Ask us to see or delete your details at any time on ${COMPANY_CONFIG.displayPhone} or ${COMPANY_CONFIG.email}.`],
];

export default function PrivacyPage() {
  return (
    <PageShell>
      <PageIntro name="Privacy policy" path="/privacy-policy" title="Privacy Policy">
        <p>What we do with the details you share.</p>
      </PageIntro>
      <div className="wrap py-16 lg:py-24 space-y-10">
        {PARTS.map(([title, text]) => (
          <section key={title} className="grid lg:grid-cols-[1fr_1.6fr] gap-3 lg:gap-16">
            <h2 className="text-2xl lg:text-3xl">{title}</h2>
            <p className="text-lg text-slate">{text}</p>
          </section>
        ))}
      </div>
    </PageShell>
  );
}
