import type { Metadata } from 'next';
import StaticPage from '@/components/StaticPage';
import { siteConfig } from '@/lib/site-config';
import { socialCards } from '@/lib/seo';

export const metadata: Metadata = {
  title: 'Disclaimer',
  description:
    'HomeRepairHow guides are general information, not professional advice. Home repair can cause harm if done wrong — know when to hire a licensed professional.',
  alternates: { canonical: '/disclaimer/' },
  ...socialCards('Disclaimer', 'HomeRepairHow guides are general information, not professional advice. Home repair can cause harm if done wrong — know when to hire a licensed professional.', '/disclaimer/'),
};

export default function DisclaimerPage() {
  return (
    <StaticPage
      eyebrow="The fine print"
      title="Disclaimer"
      intro="Please read this before following any guide."
      updated="December 25, 2026"
    >
      <h2>Not professional advice</h2>
      <p>
        HomeRepairHow is run by {siteConfig.author.name}, a {siteConfig.author.role.toLowerCase()}.{' '}
        {siteConfig.author.note} The information here is{' '}
        <strong>compiled from different sources</strong> — manufacturer instructions and
        official guidance — and rewritten in our own words as general information. It is not
        first-hand trade experience. We cannot help with your specific home, diagnose a
        problem, do a repair for you, or reply to repair questions. These guides are not a
        substitute for a licensed plumber, electrician, contractor, or other qualified
        professional who can see your home.
      </p>

      <h2>Home repair carries risk</h2>
      <p>
        Even small repairs can cause injury or property damage if done wrong — water damage from a
        bad seal, shock from electricity, or a fall from a ladder. Every guide starts with a
        safety warning and lists conditions where you must stop and call a professional. Following
        those warnings is your responsibility.
      </p>
      <ul>
        <li>Never work on live circuits, gas lines, or load-bearing walls.</li>
        <li>Turn off water or power where a guide tells you to.</li>
        <li>Follow the instructions and warnings for your specific product — they override general guidance here.</li>
        <li>Check local codes and permit rules, and get landlord permission if you rent.</li>
      </ul>

      <h2>Accuracy</h2>
      <p>
        We cite sources and date every guide, but products, codes, and manufacturer guidance
        change. We do not guarantee that a guide is complete or current for your model or your
        home. If anything in a guide conflicts with your product manual or local code, follow the
        manual and the code.
      </p>

      <h2>External links</h2>
      <p>
        Links to manufacturer and government pages are for reference. We do not control those
        sites and are not responsible for their content.
      </p>
    </StaticPage>
  );
}
