import type { Metadata } from 'next';
import Link from 'next/link';
import StaticPage from '@/components/StaticPage';
import { guides } from '@/lib/guides';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'About HomeRepairHow',
  description:
    'Who runs HomeRepairHow, why it exists, and how guides are researched and checked. Run by a software developer, not a licensed contractor.',
  alternates: { canonical: '/about/' },
};

export default function AboutPage() {
  return (
    <StaticPage
      eyebrow="About the handbook"
      title="About HomeRepairHow"
      intro="HomeRepairHow is a handbook of step-by-step guides for small home repairs — the jobs US homeowners and renters can do safely with basic tools. It is a guide site, not a repair service: we do not book jobs or send anyone to your home."
    >
      <h2>Who runs this site</h2>
      <p>
        HomeRepairHow is run by {siteConfig.author.name}, a {siteConfig.author.role.toLowerCase()}.
        To be clear and honest: {siteConfig.author.note} He does not hold a trade license and does
        not present himself as a tradesperson.
      </p>
      <p>
        Because of that, guides on this site are limited to low-risk jobs and are researched from
        manufacturer instructions and official guidance — for example the U.S. EPA, the U.S. Fire
        Administration, the Consumer Product Safety Commission, and product makers such as Kohler,
        Moen, USG, DAP, Schlage, Kwikset, and Leviton. Each guide lists its sources.
      </p>

      <h2>Why this site exists</h2>
      <p>
        Small home problems — a running toilet, a squeaky door, a chirping smoke alarm — are
        stressful when you do not know where to start, and bad advice can cause real harm. This
        site exists to give a calm, clear answer: what is likely wrong, what tools you need, the
        steps in order, and the exact point where you should stop and call a licensed
        professional.
      </p>
      <p>
        The handbook currently holds {guides.length} guides across plumbing, walls and drywall,
        doors and hardware, and safety-first electrical basics. New guides are added only when
        they can be sourced and safety-checked to the same standard.
      </p>

      <h2>How content is checked</h2>
      <ul>
        <li>Every guide is written from scratch in plain American English. We do not copy other sites.</li>
        <li>Every guide carries a last-reviewed date and at least two official or manufacturer sources.</li>
        <li>We never invent statistics, prices, quotes, reviews, or credentials.</li>
        <li>Safety warnings and professional-referral lines appear on every guide.</li>
        <li>Guides are reviewed and updated at least every 12 months.</li>
      </ul>
      <p>
        Read the full <Link href="/editorial-policy/">Editorial Policy</Link> for how guides are
        written, sourced, and reviewed. If you spot an error, please{' '}
        <Link href="/contact/">tell us</Link> — safety-related corrections are fixed first.
      </p>

      <h2>What this site does not do</h2>
      <p>
        We do not teach wiring work, gas line work, or structural changes, and we never tell
        readers to work on live circuits, gas lines, or load-bearing walls. Those jobs belong to
        licensed professionals. Our guides are general information, not professional advice for
        your specific home — see the <Link href="/disclaimer/">Disclaimer</Link>.
      </p>
    </StaticPage>
  );
}
