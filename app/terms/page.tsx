import type { Metadata } from 'next';
import StaticPage, { H2, Placeholder } from '@/components/StaticPage';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Terms of Use',
  description:
    'The terms for using HomeRepairHow: general information only, your responsibility for safety, and limits on liability.',
  alternates: { canonical: '/terms/' },
};

export default function TermsPage() {
  return (
    <StaticPage
      title="Terms of Use"
      intro="The rules for using this site, in plain English. Last updated December 25, 2026."
    >
      <p>
        <strong>Owner note:</strong> replace every <Placeholder>[placeholder]</Placeholder> and
        have these terms reviewed by a lawyer before launch.
      </p>

      <H2>General information only</H2>
      <p>
        HomeRepairHow guides are general information about common home repairs. They are not
        professional advice for your specific home, and using this site does not create a
        contractor, plumber, electrician, or advisor relationship between you and us. The site is
        operated by <Placeholder>{siteConfig.legalEntity}</Placeholder>.{' '}
        {siteConfig.author.note}
      </p>

      <H2>Your responsibility</H2>
      <ul>
        <li>Read the safety warning on every guide before you start, and follow the instructions for your specific product.</li>
        <li>Check your local building codes and, if you rent, your lease. Some repairs need landlord permission or a permit.</li>
        <li>Stop and hire a licensed professional whenever a guide says to, or whenever you are unsure.</li>
        <li>Never work on live circuits, gas lines, or load-bearing walls based on this site.</li>
      </ul>

      <H2>No warranty</H2>
      <p>
        We work to keep guides accurate and sourced, but we do not guarantee that any guide is
        complete, current, or right for your situation. Products and homes vary. The site is
        provided &ldquo;as is&rdquo; without warranties of any kind.
      </p>

      <H2>Limitation of liability</H2>
      <p>
        To the fullest extent allowed by law, we are not liable for injury, damage, or loss that
        results from using or misusing information on this site. Nothing in these terms limits
        liability that cannot be limited by law. Governing jurisdiction:{' '}
        <Placeholder>{siteConfig.jurisdiction}</Placeholder>.
      </p>

      <H2>Content and links</H2>
      <p>
        Guide text and site design belong to HomeRepairHow unless stated otherwise. You may link
        to our pages and quote short excerpts with credit and a link. Links to manufacturer and
        government sites are provided for reference; we do not control those sites.
      </p>

      <H2>Changes</H2>
      <p>
        We may update these terms. The current version always lives on this page. Questions:
        contact <Placeholder>{siteConfig.contactEmail}</Placeholder>.
      </p>
    </StaticPage>
  );
}
