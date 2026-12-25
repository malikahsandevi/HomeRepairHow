import type { Metadata } from 'next';
import StaticPage, { H2, Placeholder } from '@/components/StaticPage';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure',
  description:
    'How HomeRepairHow may earn commissions from affiliate links, what is live now (nothing), and the rules we follow.',
  alternates: { canonical: '/affiliate-disclosure/' },
};

export default function AffiliateDisclosurePage() {
  return (
    <StaticPage
      title="Affiliate Disclosure"
      intro="How this site may earn money from product links — stated plainly. Last updated December 25, 2026."
    >
      <H2>Current status: no live affiliate links</H2>
      <p>
        As of this version of the site, <strong>no affiliate links are live</strong>. Tools and
        materials in guides are named generically, and nothing on this site earns a commission
        today.
      </p>

      <H2>What may change later</H2>
      <p>
        After the owner is approved by affiliate programs{' '}
        <Placeholder>[owner: list programs here, e.g. Amazon Associates, Home Depot, Lowe&apos;s]</Placeholder>,
        some product links may become affiliate links. If you click one and buy something, the
        retailer may pay this site a commission at no extra cost to you. Any such link will be
        disclosed on the page, near the link, as well as here.
      </p>

      <H2>Our rules</H2>
      <ul>
        <li>We only link products that are genuinely useful for the specific step.</li>
        <li>We never write fake reviews and never claim to have tested a product we have not tested.</li>
        <li>A commission never changes the safety advice in a guide. If the right answer is &ldquo;call a professional,&rdquo; that is what the guide says.</li>
        <li>Guides stay useful with generic, store-brand, or already-owned tools. You never need a specific brand to follow them.</li>
      </ul>

      <H2>Advertising</H2>
      <p>
        Display advertising (such as Google AdSense) is also off in the current build. If ads are
        enabled later, this page and the Privacy Policy will be updated first.
      </p>
    </StaticPage>
  );
}
