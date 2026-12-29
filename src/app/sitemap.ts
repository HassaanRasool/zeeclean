import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/companyConfig';
import { SERVICES } from '@/data/servicesData';

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, priority: 1 },
    ...SERVICES.map((s) => ({ url: `${SITE_URL}/${s.id}`, priority: 0.8 })),
  ];
}
