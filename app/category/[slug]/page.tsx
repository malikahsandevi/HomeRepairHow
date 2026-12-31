import Link from 'next/link';
import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { ArrowRight, ChevronRight } from 'lucide-react';
import AdSlot from '@/components/AdSlot';
import GuideRow from '@/components/GuideRow';
import { BlogCard } from '@/components/BlogFinder';
import { blogPosts, type BlogCategory } from '@/lib/blog';
import GuideVisual from '@/components/GuideVisual';
import { GuideBadge, TipBadge } from '@/components/ContentBadge';
import JsonLd from '@/components/JsonLd';
import { categoryIcons } from '@/components/category-icons';
import { activeCategories, getCategory, guidesInCategory } from '@/lib/guides';
import { toIndexItem } from '@/lib/index-items';
import { siteConfig } from '@/lib/site-config';
import { socialCards } from '@/lib/seo';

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
    ...socialCards(
      `${category.name} Repair Guides`,
      category.description,
      `/category/${category.slug}/`,
    ),
  };
}

export default async function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const category = getCategory(slug);
  if (!category || guidesInCategory(category.slug).length < 2) notFound();
  const list = guidesInCategory(category.slug);
  const chapters = activeCategories();
  const chapterNo = chapters.findIndex((c) => c.slug === category.slug) + 1;
  const Icon = categoryIcons[category.slug];
  const others = chapters.filter((c) => c.slug !== category.slug);
  const blogCategory: Record<string, BlogCategory> = {
    plumbing: 'Plumbing',
    'walls-and-drywall': 'Walls & Paint',
    'doors-and-hardware': 'Doors & Hardware',
    electrical: 'Electrical & Safety',
  };
  const tips = blogPosts.filter((post) => post.category === blogCategory[category.slug]).slice(0, 3);

  return (
    <div className="wrap py-8 sm:py-10">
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
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-sm text-muted">
        <Link href="/" className="font-medium no-underline hover:text-accentdark hover:underline hover:underline-offset-4">
          Guide index
        </Link>
        <ChevronRight size={14} aria-hidden />
        <span aria-current="page" className="font-semibold text-ink">
          {category.name}
        </span>
      </nav>

      <div className="dotgrid mt-6 rounded-[6px] border-[1.5px] border-ink bg-card p-6 sm:p-8" style={{ boxShadow: 'var(--hard-shadow)' }}>
        <div className="grid items-center gap-7 lg:grid-cols-[minmax(0,1fr)_21rem]">
          <div className="min-w-0">
            <p className="spec text-accentdark">
              Chapter {String(chapterNo).padStart(2, '0')} · {list.length} guides
            </p>
            <h1 className="mt-2 font-display text-4xl leading-tight font-semibold tracking-tight text-ink sm:text-5xl">
              {category.name} Repair Guides
            </h1>
            <p className="mt-3 text-lg leading-relaxed text-ink2">{category.description}</p>
            <p className="mt-4 text-sm leading-relaxed text-muted">
              These are guides to follow yourself, in order — safety warning first, tools
              checklist, numbered steps, and clear stop conditions on every page.
            </p>
          </div>
          <figure className="dotgrid m-0 overflow-hidden rounded-[6px] border-[1.5px] border-ink bg-paper2 px-3 pt-3">
            <GuideVisual slug={list[0].slug} />
            <figcaption className="spec flex items-center gap-2 border-t border-dashed border-linestrong px-2 py-2.5 text-muted">
              <Icon size={14} className="flex-none text-green" aria-hidden />
              From this chapter: {list[0].title.replace('How to ', '')}
            </figcaption>
          </figure>
        </div>
      </div>

      <section className="mt-10" aria-label="Step-by-step guides in this chapter">
        <GuideBadge />
        <h2 className="mt-2 font-display text-3xl font-semibold text-ink">{category.name} step-by-step guides</h2>
        <p className="mt-1.5 text-sm text-muted">Deep handbook fixes with safety, tools, diagnosis, and numbered steps.</p>
      </section>
      <div className="panel mt-5 divide-y divide-dashed divide-line overflow-hidden">
        {list.map((g) => (
          <GuideRow key={g.slug} item={toIndexItem(g.slug)} />
        ))}
      </div>

      <AdSlot unit="leaderboard" />

      <section className="mt-12" aria-label="Related repair tips">
        <TipBadge />
        <h2 className="mt-1 font-display text-3xl font-semibold text-ink">
          {category.name} repair tips blog
        </h2>
        <p className="mt-1.5 text-sm text-muted">Short blog articles on this topic — separate from the step-by-step guides above. <Link href="/blog/" className="font-semibold text-accentdark underline underline-offset-2">All repair tips</Link></p>
        <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {tips.map((post) => (
            <BlogCard key={post.slug} post={post} index={blogPosts.indexOf(post)} />
          ))}
        </div>
      </section>


      <section className="mt-12" aria-label="Other chapters">
        <p className="spec text-accentdark">Other chapters</p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-ink">Keep browsing the manual</h2>
        <div className="mt-5 grid gap-4 sm:grid-cols-3">
          {others.map((c) => {
            const OtherIcon = categoryIcons[c.slug];
            return (
              <Link
                key={c.slug}
                href={`/category/${c.slug}/`}
                className="panel-soft group overflow-hidden no-underline transition-colors hover:bg-accentsoft"
              >
                <span className="dotgrid block border-b border-dashed border-linestrong bg-paper2 px-6 pt-3">
                  <GuideVisual slug={guidesInCategory(c.slug)[0].slug} variant="thumb" decorative />
                </span>
                <span className="block p-5">
                <span className="flex items-center justify-between">
                  <span className="flex h-10 w-10 items-center justify-center rounded-[4px] border border-linestrong bg-greensoft text-green">
                    <OtherIcon size={18} aria-hidden />
                  </span>
                  <span className="spec text-muted">{guidesInCategory(c.slug).length} guides</span>
                </span>
                <span className="mt-3 flex items-center justify-between gap-3 font-display text-xl font-semibold text-ink group-hover:text-accentdark">
                  {c.name}
                  <ArrowRight size={17} className="row-arrow flex-none text-muted" aria-hidden />
                </span>
                </span>
              </Link>
            );
          })}
        </div>
      </section>

      <AdSlot unit="box" />

      <AdSlot unit="native" />

      <section
        className="mt-12 rounded-[6px] border-[1.5px] border-ink p-6 sm:p-8"
        style={{ background: 'var(--green-panel)', color: 'var(--on-green)' }}
        aria-label="Safety promise"
      >
        <p className="spec opacity-70">Safety first, every chapter</p>
        <h2 className="mt-1.5 font-display text-2xl font-semibold sm:text-3xl">
          Know when to stop and call a pro
        </h2>
        <p className="mt-2 max-w-2xl text-sm leading-relaxed opacity-90">
          Every guide in this chapter starts with its safety warning and names the exact
          point where the job stops being DIY. Compiled from manufacturer and official
          sources — general information only, not personal advice.
        </p>
      </section>

      <AdSlot unit="leaderboard2" />
    </div>
  );
}
