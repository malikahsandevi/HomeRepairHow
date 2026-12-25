import type { Metadata } from 'next';
import Link from 'next/link';
import StaticPage from '@/components/StaticPage';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Editorial Policy',
  description:
    'How HomeRepairHow guides are written, sourced, reviewed, and updated — including safety rules and what we never publish.',
  alternates: { canonical: '/editorial-policy/' },
};

export default function EditorialPolicyPage() {
  return (
    <StaticPage
      eyebrow="How guides are made"
      title="Editorial Policy"
      intro="How our guides are written, sourced, and reviewed — and the lines we do not cross."
    >
      <h2>Who writes the guides</h2>
      <p>
        Guides are researched and written by {siteConfig.author.name}, a{' '}
        {siteConfig.author.role.toLowerCase()}. {siteConfig.author.note} We state this plainly so
        readers can judge the content for what it is: carefully researched general guidance, not
        the advice of a licensed tradesperson.
      </p>

      <h2>How a guide is made</h2>
      <ul>
        <li>We choose low-risk topics that a homeowner or renter can do with basic tools.</li>
        <li>We research manufacturer instructions and official guidance first, then write the guide from scratch in plain American English.</li>
        <li>Every guide follows the same structure: safety warning, short answer, tools and materials, time and difficulty, numbered steps, when to call a professional, common mistakes, sources, affiliate disclosure, and FAQs.</li>
        <li>Every guide shows a last-reviewed date and links at least two official or manufacturer sources.</li>
      </ul>

      <h2>Safety rules</h2>
      <ul>
        <li>Every guide opens with a safety warning, including when to turn off power or water and when to call a licensed professional.</li>
        <li>We never instruct readers to work on live circuits, gas lines, or load-bearing walls.</li>
        <li>Electrical content is limited to no-wiring tasks such as pressing GFCI test/reset buttons and changing a smoke alarm battery.</li>
        <li>If a job can cause serious harm when done wrong, we say so and refer readers to a licensed professional.</li>
      </ul>

      <h2>Accuracy rules</h2>
      <ul>
        <li>We never invent statistics, prices, quotes, reviews, testimonials, or credentials.</li>
        <li>If a number matters, it comes from a cited source or it is left out.</li>
        <li>We do not copy text from other websites, including competitors.</li>
        <li>We do not claim to have tested products we have not tested.</li>
        <li>Product names in guides are generic unless a manufacturer source is being cited.</li>
      </ul>

      <h2>Review and updates</h2>
      <p>
        Guides are reviewed at least every 12 months, and sooner if manufacturer or official
        guidance changes. The last-reviewed date on each guide shows when it was last checked.
        Because wrong home-repair advice can cause real harm, safety wording is re-checked against
        the cited sources at every review.
      </p>

      <h2>Corrections</h2>
      <p>
        If you spot an error, please tell us through the <Link href="/contact/">contact page</Link>{' '}
        or by email at{' '}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
        Safety-related corrections are treated as urgent and fixed first.
      </p>
    </StaticPage>
  );
}
