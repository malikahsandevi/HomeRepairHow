import type { Metadata } from 'next';
import StaticPage, { H2, Placeholder } from '@/components/StaticPage';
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
      title="Privacy Policy"
      intro="Plain-English summary of what this site collects and what it does not. Last updated December 25, 2026."
    >
      <p>
        <strong>Owner note:</strong> this policy is written in plain English for the site as built.
        Before launch, replace every <Placeholder>[placeholder]</Placeholder> and have the policy
        reviewed by a lawyer for your jurisdiction.
      </p>

      <H2>Who we are</H2>
      <p>
        HomeRepairHow is operated by <Placeholder>{siteConfig.legalEntity}</Placeholder>,{' '}
        <Placeholder>{siteConfig.businessAddress}</Placeholder>. You can reach us at{' '}
        <Placeholder>{siteConfig.contactEmail}</Placeholder>.
      </p>

      <H2>What we collect</H2>
      <p>
        As built, this is a static website with no accounts, no comments, and no newsletter. We do
        not ask for your name, email, or any personal information, and the site uses no browser
        storage of its own. Our hosting provider may keep standard server logs (such as IP address
        and pages requested) for security and reliability, as most hosts do.
      </p>

      <H2>Cookies, analytics, and advertising</H2>
      <p>
        Analytics and advertising are <strong>off</strong> in the current build, so no analytics or
        ad scripts load and no advertising cookies are set by this site.
      </p>
      <p>
        If the owner later enables Google AdSense or an analytics tool, those services may set
        cookies and collect usage data under their own policies, and this page must be updated
        before they are switched on — including consent handling for visitors in regions that
        require it, such as the EU. <Placeholder>[owner: update this section before enabling ads or analytics]</Placeholder>
      </p>

      <H2>Affiliate links</H2>
      <p>
        No affiliate links are live yet. If affiliate links are added later, the retailer may set
        a cookie to credit the referral. See our Affiliate Disclosure page.
      </p>

      <H2>External links</H2>
      <p>
        Guides link to manufacturer and government sources. We are not responsible for the privacy
        practices of those sites.
      </p>

      <H2>Your choices</H2>
      <p>
        You can block or delete cookies in your browser settings at any time. Because we hold no
        accounts or personal profiles, there is normally nothing for us to delete. For any privacy
        question, contact <Placeholder>{siteConfig.contactEmail}</Placeholder>.
      </p>

      <H2>Children</H2>
      <p>This site is written for adults who maintain a home. It is not directed at children.</p>

      <H2>Changes</H2>
      <p>
        If this policy changes, the updated version will be posted here with a new date. Governing
        jurisdiction: <Placeholder>{siteConfig.jurisdiction}</Placeholder>.
      </p>
    </StaticPage>
  );
}
