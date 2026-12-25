import type { MetadataRoute } from 'next';
import { activeCategories, guides } from '@/lib/guides';
import { siteConfig } from '@/lib/site-config';

export const dynamic = 'force-static';

export default function sitemap(): MetadataRoute.Sitemap {
  const base = siteConfig.siteUrl;
  const staticPages = [
    '/',
    '/about/',
    '/editorial-policy/',
    '/contact/',
    '/privacy-policy/',
    '/terms/',
    '/disclaimer/',
    '/affiliate-disclosure/',
  ];
  return [
    ...staticPages.map((path) => ({
      url: `${base}${path}`,
      lastModified: new Date('2026-12-25'),
    })),
    ...activeCategories().map((c) => ({
      url: `${base}/category/${c.slug}/`,
      lastModified: new Date('2026-12-25'),
    })),
    ...guides.map((g) => ({
      url: `${base}/guides/${g.slug}/`,
      lastModified: new Date(g.updated),
    })),
  ];
}
