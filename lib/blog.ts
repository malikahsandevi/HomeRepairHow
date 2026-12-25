/**
 * Repair Tips blog content. Posts are compiled from manufacturer and
 * official sources (linked per post), written in our own words, and
 * verified against those sources. General information only — no
 * personal repair advice, no first-hand trade claims.
 */
import { blogPostsA } from '@/lib/blog-posts-a';
import { blogPostsB } from '@/lib/blog-posts-b';

export type BlogCategory =
  | 'Plumbing'
  | 'Walls & Paint'
  | 'Doors & Hardware'
  | 'Electrical & Safety'
  | 'Home Care';

export const BLOG_CATEGORIES: BlogCategory[] = [
  'Plumbing',
  'Walls & Paint',
  'Doors & Hardware',
  'Electrical & Safety',
  'Home Care',
];

export type TipAction =
  | 'look' | 'turn' | 'push' | 'pull' | 'lift' | 'tighten'
  | 'loosen' | 'wipe' | 'check' | 'wait' | 'call';

export interface BlogTip {
  heading: string;
  text: string;
  action: TipAction;
}

export interface BlogPost {
  slug: string;
  title: string;
  category: BlogCategory;
  description: string;
  tags: string[];
  visual: string;
  relatedGuide: string;
  intro: string;
  quickAnswer: string;
  tips: BlogTip[];
  checklistTitle: string;
  checklist: { label: string; good: boolean }[];
  callPro: string;
  sources: { label: string; url: string }[];
}

export const BLOG_DATE = '2026-12-25';

export const blogPosts: BlogPost[] = [
  ...(blogPostsA as BlogPost[]),
  ...(blogPostsB as BlogPost[]),
];

export function getPost(slug: string): BlogPost | undefined {
  return blogPosts.find((p) => p.slug === slug);
}

export function relatedPosts(post: BlogPost, count = 3): BlogPost[] {
  return [
    ...blogPosts.filter((p) => p.category === post.category && p.slug !== post.slug),
    ...blogPosts.filter((p) => p.category !== post.category),
  ].slice(0, count);
}

export function readingMinutes(post: BlogPost): number {
  const words = [
    post.intro,
    post.quickAnswer,
    ...post.tips.map((t) => `${t.heading} ${t.text}`),
    ...post.checklist.map((c) => c.label),
    post.callPro,
  ]
    .join(' ')
    .split(/\s+/)
    .filter(Boolean).length;
  return Math.max(2, Math.round(words / 200));
}
