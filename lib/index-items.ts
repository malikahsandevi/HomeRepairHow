import type { GuideIndexItem } from '@/components/GuideRow';
import { getCategory, guides } from '@/lib/guides';

/** Build the table-of-contents row data for a guide slug. */
export function toIndexItem(slug: string): GuideIndexItem {
  const index = guides.findIndex((g) => g.slug === slug);
  const g = guides[index];
  return {
    slug: g.slug,
    title: g.title,
    category: g.category,
    categoryName: getCategory(g.category)?.name ?? 'Guides',
    description: g.description,
    time: g.time,
    difficulty: g.difficulty,
    updated: g.updated,
    index,
  };
}
