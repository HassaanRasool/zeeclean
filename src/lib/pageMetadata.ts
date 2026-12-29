import type { Metadata } from 'next';

/** Titles are written in full, so the layout must not append the business name again. */
export const pageMetadata = (path: string, title: string, description: string, image = '/image.png'): Metadata => ({
  title: { absolute: title },
  description,
  alternates: { canonical: path },
  openGraph: { title, description, url: path, type: 'website', siteName: 'Zee Services', images: [{ url: image }] },
});
