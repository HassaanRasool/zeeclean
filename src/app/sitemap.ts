import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/data/companyConfig';
import { SERVICES } from '@/data/services';

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ['', '/services', ...SERVICES.filter((s) => !s.draft).map((s) => `/${s.slug}`), '/about-us', '/contact-us', '/become-a-partner'];
  return paths.map((path) => ({ url: `${SITE_URL}${path}` }));
}
