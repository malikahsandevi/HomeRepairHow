import type { Metadata } from 'next';
import StaticPage from '@/components/StaticPage';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure',
  description:
    'How HomeRepairHow may earn commissions from affiliate links, what is live now (nothing), and the rules we follow.',
  alternates: { canonical: '/affiliate-disclosure/' },
};

export default function AffiliateDisclosurePage() {
  return (
    <StaticPage
      eyebrow="The fine print"
      title="Affiliate Disclosure"
      intro="How this site may earn money from product links — stated plainly."
      updated="December 25, 2026"
    >
      <h2>Current status: no live affiliate links</h2>
      <p>
        As of this version of the site, <strong>no affiliate links are live</strong>. Tools and
        materials in guides are named generically, and nothing on this site earns a commission
        today.
      </p>

      <h2>What may change later</h2>
      <p>
        In the future, some product links may become affiliate links through retailer programs
        such as Amazon Associates, Home Depot, or Lowe&rsquo;s. If you click one and buy
        something, the retailer may pay this site a commission at no extra cost to you. Any such
        link will be disclosed on the page, near the link, as well as here, and this page will
        name the programs in use.
      </p>

      <h2>Our rules</h2>
      <ul>
        <li>We only link products that are genuinely useful for the specific step.</li>
        <li>We never write fake reviews and never claim to have tested a product we have not tested.</li>
        <li>A commission never changes the safety advice in a guide. If the right answer is &ldquo;call a professional,&rdquo; that is what the guide says.</li>
        <li>Guides stay useful with generic, store-brand, or already-owned tools. You never need a specific brand to follow them.</li>
      </ul>

      <h2>Advertising</h2>
      <p>
        This site also carries display advertising provided by Adsterra. Ads are labeled by
        the ad network, never appear in the header, hero, or footer, and never change the
        safety advice in a guide. See the Privacy Policy for how ad cookies work and how to
        opt out.
      </p>
    </StaticPage>
  );
}
