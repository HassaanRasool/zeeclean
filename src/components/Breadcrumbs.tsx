import Link from 'next/link';
import { JsonLd } from '@/components/JsonLd';
import { SITE_URL } from '@/data/companyConfig';

export const Breadcrumbs = ({ trail }: { trail: { name: string; path: string }[] }) => {
  const items = [{ name: 'Home', path: '/' }, ...trail];
  return (
    <>
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: items.map((item, i) => ({
            '@type': 'ListItem',
            position: i + 1,
            name: item.name,
            item: `${SITE_URL}${item.path === '/' ? '' : item.path}`,
          })),
        }}
      />
      <nav aria-label="Breadcrumb" className="mb-6 text-white/80">
        <ol className="flex flex-wrap gap-x-2">
          {items.map((item, i) => (
            <li key={item.path} className="flex gap-x-2">
              {i > 0 && <span aria-hidden>/</span>}
              {i < items.length - 1 ? (
                <Link href={item.path} className="hover:text-white underline underline-offset-4 decoration-white/40">
                  {item.name}
                </Link>
              ) : (
                <span aria-current="page">{item.name}</span>
              )}
            </li>
          ))}
        </ol>
      </nav>
    </>
  );
};
