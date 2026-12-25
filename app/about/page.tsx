import type { Metadata } from 'next';
import Link from 'next/link';
import StaticPage from '@/components/StaticPage';
import { guides } from '@/lib/guides';
import { siteConfig } from '@/lib/site-config';
import { socialCards } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'About HomeRepairHow',
  description:
    'Who runs HomeRepairHow, why it exists, and how guides are researched and checked. Run by a software developer, not a licensed contractor.',
  alternates: { canonical: '/about/' },
  ...socialCards('About HomeRepairHow', 'Who runs HomeRepairHow, why it exists, and how guides are researched and checked. Run by a software developer, not a licensed contractor.', '/about/'),
};

export default function AboutPage() {
  return (
    <StaticPage
      eyebrow="About the handbook"
      title="About HomeRepairHow"
      intro="HomeRepairHow is a handbook of step-by-step guides for small home repairs — the jobs US homeowners and renters can do safely with basic tools. It is a guide site, not a repair service: we do not book jobs or send anyone to your home."
    >
      <h2>Compiled information, honestly labeled</h2>
      <p>
        The information on this site is <strong>compiled from different sources</strong> —
        manufacturer instructions and official guidance — and rewritten in our own words, with
        the sources linked on every guide. It is collected information, not first-hand trade
        experience: we have not done these repairs for you, and we cannot help with your
        specific home, diagnose a problem, or offer a repair service. What we can do is put
        the steps, the safety warnings, and the stop conditions in one clear place.
      </p>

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
        written, sourced, and reviewed. This site has no contact inbox and cannot reply to
        repair questions — it publishes compiled guides only, with no personal repair advice
        or support.
      </p>

      <h2>What this site does not do</h2>
      <p>
        We do not teach wiring work, gas line work, or structural changes, and we never tell
        readers to work on live circuits, gas lines, or load-bearing walls. Those jobs belong to
        licensed professionals. We cannot advise on, diagnose, or fix your specific home. Our
        guides are general information compiled from the sources cited on each page, not
        professional advice — see the <Link href="/disclaimer/">Disclaimer</Link>.
      </p>
    </StaticPage>
  );
}
