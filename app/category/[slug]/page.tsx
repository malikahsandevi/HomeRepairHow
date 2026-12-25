import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ChevronRight } from 'lucide-react';
import GuideCard from '@/components/GuideCard';
import JsonLd from '@/components/JsonLd';
import { activeCategories, getCategory, guidesInCategory } from '@/lib/guides';
import { siteConfig } from '@/lib/site-config';

// Only categories with at least 2 guides get a page (per brief).
export function generateStaticParams() {
  return activeCategories().map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category) return {};
  return {
    title: `${category.name} Repair Guides`,
    description: category.description,
    alternates: { canonical: `/category/${category.slug}/` },
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category || guidesInCategory(category.slug).length < 2) notFound();
  const list = guidesInCategory(category.slug);

  return (
    <div className="wrap py-10">
      <JsonLd
        data={{
          '@context': 'https://schema.org',
          '@type': 'BreadcrumbList',
          itemListElement: [
            { '@type': 'ListItem', position: 1, name: 'Home', item: `${siteConfig.siteUrl}/` },
            {
              '@type': 'ListItem',
              position: 2,
              name: category.name,
              item: `${siteConfig.siteUrl}/category/${category.slug}/`,
            },
          ],
        }}
      />
      <nav aria-label="Breadcrumb" className="flex items-center gap-1 text-sm text-muted">
        <Link href="/" className="no-underline hover:text-brand-dark hover:underline">Home</Link>
        <ChevronRight size={14} aria-hidden />
        <span aria-current="page" className="font-medium text-ink">{category.name}</span>
      </nav>

      <h1 className="mt-6 text-3xl font-extrabold tracking-tight text-ink md:text-4xl">
        {category.name} Repair Guides
      </h1>
      <p className="mt-3 max-w-2xl leading-relaxed text-muted">{category.description}</p>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {list.map((g) => (
          <GuideCard key={g.slug} guide={g} />
        ))}
      </div>
    </div>
  );
}
