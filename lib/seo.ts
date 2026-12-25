import type { Metadata } from 'next';
import { siteConfig } from '@/lib/site-config';

/** Shared social-card fields so every page type carries complete
 *  Open Graph + Twitter cards with absolute URLs (metadataBase in
 *  the root layout resolves the relative paths). */
export const OG_IMAGE = {
  url: '/og.png',
  width: 1200,
  height: 630,
  alt: 'HomeRepairHow — step-by-step home repair guides',
};

export function socialCards(
  title: string,
  description: string,
  path: string,
  type: 'website' | 'article' = 'website',
): Pick<Metadata, 'openGraph' | 'twitter'> {
  return {
    openGraph: {
      type,
      siteName: siteConfig.name,
      locale: 'en_US',
      title,
      description,
      url: path,
      images: [OG_IMAGE],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
