import type { Metadata } from 'next';
import Link from 'next/link';
import StaticPage from '@/components/StaticPage';
import { siteConfig } from '@/lib/site-config';
import { socialCards } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'The terms for using HomeRepairHow: general information only, your responsibility for safety, and limits on liability.',
  alternates: { canonical: '/terms/' },
  ...socialCards('Terms of Use', 'The terms for using HomeRepairHow: general information only, your responsibility for safety, and limits on liability.', '/terms/'),
};

export default function TermsPage() {
  return (
    <StaticPage
      eyebrow="The fine print"
      title="Terms of Use"
      intro="The rules for using this site, in plain English."
      updated="December 25, 2026"
    >
      <h2>General information only</h2>
      <p>
        HomeRepairHow guides are general information about common home repairs. They are not
        professional advice for your specific home, and using this site does not create a
        contractor, plumber, electrician, or advisor relationship between you and us.{' '}
        {siteConfig.author.note} See also the <Link href="/disclaimer/">Disclaimer</Link>.
      </p>

      <h2>Your responsibility</h2>
      <ul>
        <li>Read the safety warning on every guide before you start, and follow the instructions for your specific product.</li>
        <li>Check your local building codes and, if you rent, your lease. Some repairs need landlord permission or a permit.</li>
        <li>Stop and hire a licensed professional whenever a guide says to, or whenever you are unsure.</li>
        <li>Never work on live circuits, gas lines, or load-bearing walls based on this site.</li>
      </ul>

      <h2>No warranty</h2>
      <p>
        We work to keep guides accurate and sourced, but we do not guarantee that any guide is
        complete, current, or right for your situation. Products and homes vary. The site is
        provided &ldquo;as is&rdquo; without warranties of any kind.
      </p>

      <h2>Limitation of liability</h2>
      <p>
        To the fullest extent allowed by law, we are not liable for injury, damage, or loss that
        results from using or misusing information on this site. Nothing in these terms limits
        liability that cannot be limited by law.
      </p>

      <h2>Content and links</h2>
      <p>
        Guide text and site design belong to HomeRepairHow unless stated otherwise. You may link
        to our pages and quote short excerpts with credit and a link. Links to manufacturer and
        government sites are provided for reference; we do not control those sites.
      </p>

      <h2>Changes</h2>
      <p>
        We may update these terms. The current version always lives on this page, with its date at
        the top.
      </p>
    </StaticPage>
  );
}
