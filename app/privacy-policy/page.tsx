import type { Metadata } from 'next';
import Link from 'next/link';
import StaticPage from '@/components/StaticPage';
import { siteConfig } from '@/lib/site-config';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'What data HomeRepairHow collects (as little as possible), how cookies and advertising would work if enabled, and your choices.',
  alternates: { canonical: '/privacy-policy/' },
};

export default function PrivacyPolicyPage() {
  return (
    <StaticPage
      eyebrow="The fine print"
      title="Privacy Policy"
      intro="A plain-English summary of what this site collects and what it does not."
      updated="December 25, 2026"
    >
      <h2>Who we are</h2>
      <p>
        HomeRepairHow is a home repair guide site run by {siteConfig.author.name}. For any privacy
        question, email{' '}
        <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
      </p>

      <h2>What we collect</h2>
      <p>
        This is a static website with no accounts, no comments, and no newsletter. We do not ask
        for your name, email, or any personal information to read a guide, and we do not build
        profiles of readers. The one thing the site stores is your light-or-dark theme choice, kept
        in your own browser on your device so the site remembers it next visit. It is never sent
        to us.
      </p>
      <p>
        Our hosting provider may keep standard server logs (such as IP address and pages
        requested) for security and reliability, as most hosts do. If you email us, we receive the
        address and message you send, and we use them only to reply.
      </p>

      <h2>Cookies, analytics, and advertising</h2>
      <p>
        Analytics and advertising are <strong>off</strong> on this site today, so no analytics or
        ad scripts load and no advertising cookies are set by us.
      </p>
      <p>
        If advertising (such as Google AdSense) or an analytics tool is enabled in the future,
        those services may set cookies and collect usage data under their own policies. This page
        will be updated before anything like that is switched on, including consent handling for
        visitors in regions that require it, such as the EU.
      </p>

      <h2>Affiliate links</h2>
      <p>
        No affiliate links are live yet. If affiliate links are added later, the retailer may set
        a cookie to credit the referral. See our{' '}
        <Link href="/affiliate-disclosure/">Affiliate Disclosure</Link>.
      </p>

      <h2>External links</h2>
      <p>
        Guides link to manufacturer and government sources. We are not responsible for the privacy
        practices of those sites.
      </p>

      <h2>Your choices</h2>
      <p>
        You can block or delete cookies and site storage in your browser settings at any time;
        clearing site data also removes your saved theme choice. Because we hold no accounts or
        personal profiles, there is normally nothing for us to delete. For any privacy question,
        contact <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>.
      </p>

      <h2>Children</h2>
      <p>This site is written for adults who maintain a home. It is not directed at children.</p>

      <h2>Changes</h2>
      <p>
        If this policy changes, the updated version will be posted here with a new date at the top
        of the page.
      </p>
    </StaticPage>
  );
}
