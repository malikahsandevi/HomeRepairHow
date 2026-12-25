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
        HomeRepairHow is a home repair guide site run by {siteConfig.author.name}. Accounts are
        optional. This site has no comment forms and no contact inbox, and nobody here can
        reply to repair questions.
      </p>

      <h2>What we collect</h2>
      <p>
        Every guide is free to read with no account, no comments, and no newsletter. We do not
        ask for your name or email to read a guide, and we do not build profiles of readers.
        The site stores your light-or-dark theme choice in your own browser on your device so
        it remembers it next visit. It is never sent to us. Your browser also caches the
        site&rsquo;s pages and files (through a service worker) so repeat visits load fast and
        pages you have opened can work offline; that cache stays on your device, is never sent
        to us, and clearing site data removes it.
      </p>
      <p>
        Our hosting provider may keep standard server logs (such as IP address and pages
        requested) for security and reliability, as most hosts do. This site has no contact
        inbox or comment forms, so we do not receive messages from visitors.
      </p>

      <h2>Optional accounts (Firebase)</h2>
      <p>
        If you choose to create an account, sign-in is handled by{' '}
        <strong>Google Firebase Authentication</strong> (Google sign-in or email and password).
        Firebase stores your name, email address, and sign-in provider so you can log in. That
        is all an account holds — there is no saved-guides list and no database of reader
        activity. We never sell account data, and account data is never used to build
        advertising profiles.
      </p>
      <p>
        You can delete your account at any time from your profile page; deleting it permanently
        removes your account. Google processes Firebase data under its own privacy policy.
      </p>

      <h2>Cookies, analytics, and advertising</h2>
      <p>
        Analytics is <strong>off</strong> on this site, so no analytics scripts load. Display
        advertising is provided by <strong>Adsterra</strong>. When ads are enabled, Adsterra
        and its advertising partners may set cookies and similar technologies and collect usage
        data (such as IP address, device and browser information, and pages viewed) to serve
        and measure ads, under Adsterra&rsquo;s own privacy policy.
      </p>
      <p>
        You can block or delete cookies in your browser settings at any time, use your
        browser&rsquo;s tracking-protection or an ad blocker, and learn about opting out of
        interest-based advertising through industry tools such as the{' '}
        <a href="https://optout.aboutads.info/" target="_blank" rel="noopener noreferrer">
          Digital Advertising Alliance opt-out page
        </a>{' '}
        and{' '}
        <a href="https://www.youronlinechoices.eu/" target="_blank" rel="noopener noreferrer">
          Your Online Choices
        </a>{' '}
        (EU). Blocking cookies does not break the guides.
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
        clearing site data also removes your theme choice and the offline page cache. If you
        made an account, you can delete it from your profile page at any time.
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
