import { Breadcrumbs } from '@/components/Breadcrumbs';

/** Navy heading band for pages without a photo. */
export const PageIntro = ({ name, path, title, children }: { name: string; path: string; title: string; children: React.ReactNode }) => (
  <section className="bg-navy text-white">
    <div className="wrap pt-8 pb-16 lg:pt-12 lg:pb-24">
      <Breadcrumbs trail={[{ name, path }]} />
      <h1 className="max-w-3xl text-[2.65rem] sm:text-6xl">
        <LahoreTitle text={title} />
      </h1>
      <div className="mt-5 max-w-2xl text-lg lg:text-xl text-white/85">{children}</div>
    </div>
  </section>
);

export const LahoreTitle = ({ text }: { text: string }) => {
  const [before, after] = text.split('in Lahore');
  if (after === undefined) return text;
  return (
    <>
      {before}
      <span className="text-parrot">in Lahore</span>
      {after}
    </>
  );
};
