/**
 * HomeRepairHow — single site configuration.
 *
 * EVERYTHING the owner needs to fill in before launch lives in this one
 * file: domain, contact email, AdSense, and analytics. Nothing else in the
 * codebase hard-codes these values.
 */
export const siteConfig = {
  name: 'HomeRepairHow',
  tagline: 'Step-by-step home repair guides for homeowners and renters',
  description:
    'Clear, safety-first, step-by-step home repair guides for US homeowners and renters, researched from manufacturer and official sources.',

  // Live on Firebase Hosting (owner's decision, 2026-12-25). Replace with
  // the real custom domain when one is bought — this one value drives
  // canonical tags, sitemap.xml, robots.txt and Open Graph URLs.
  siteUrl: 'https://homerepairhow.web.app',

  // No public contact email: the owner does not offer personal repair
  // advice or support replies. Do not render an email anywhere.
  contactEmail: '',

  // Author honesty: the site is run by a software developer, not a
  // licensed contractor or tradesperson. Keep this accurate.
  author: {
    name: 'Ahsan Ali',
    role: 'Software developer and site editor',
    note: 'Ahsan Ali is a software developer, not a licensed contractor, plumber, or electrician.',
  },

  // Owner-only notes (never rendered on the site): legal entity name,
  // business address and jurisdiction are still to be confirmed, and the
  // Privacy Policy / Terms still need a lawyer's review. The rendered
  // legal pages are written generically until then — see README.
  legalEntity: '',
  businessAddress: '',
  jurisdiction: '',

  ads: {
    // Adsterra display ads (owner's order, 2026-12-25). Paste each
    // unit's code from the Adsterra dashboard into the matching slot
    // below and set enabled: true. Nothing renders while disabled or
    // while a code is empty — slots are invisible until an ad fills.
    // Per-screen sizes: create each banner size as its own Adsterra
    // unit (mobile 320x50, tablet 468x60, desktop 728x90 for the
    // leaderboard; box 300x250; rails 160x600 / 160x300 desktop only)
    // and paste the code for that screen. Native units are responsive
    // — the same code can go in all three sizes.
    adsterra: {
      // LIVE codes (2026-12-25): website ID 6313324, Approved, adult
      // ads off. Unit IDs/keys are saved in README — do not reopen
      // the Adsterra panel to fetch them.
      enabled: true,
      units: {
        leaderboard: {
          mobile: "<script>atOptions={'key':'8b8a67a6b8359b5d50a1dfcf661aefc3','format':'iframe','height':50,'width':320,'params':{}};</script><script data-cfasync=\"false\" src=\"https://bauval.org/22/8b8a67a6b8359b5d50a1dfcf661aefc3\"></script>",
          tablet: "<script>atOptions={'key':'6f739aa414aea35f598eb837e8efc4cf','format':'iframe','height':60,'width':468,'params':{}};</script><script data-cfasync=\"false\" src=\"https://bauval.org/22/6f739aa414aea35f598eb837e8efc4cf\"></script>",
          desktop: "<script>atOptions={'key':'e35e3e8ed641bf6ca55c74c5fbac4515','format':'iframe','height':90,'width':728,'params':{}};</script><script data-cfasync=\"false\" src=\"https://bauval.org/22/e35e3e8ed641bf6ca55c74c5fbac4515\"></script>",
        },
        native: {
          mobile: "<script async fetchpriority=\"high\" data-cfasync=\"false\" src=\"https://bauval.org/21/0c81a67b1e57a8e289365369d700ad3a\"></script><div id=\"container-0c81a67b1e57a8e289365369d700ad3a\"></div>",
          tablet: "<script async fetchpriority=\"high\" data-cfasync=\"false\" src=\"https://bauval.org/21/0c81a67b1e57a8e289365369d700ad3a\"></script><div id=\"container-0c81a67b1e57a8e289365369d700ad3a\"></div>",
          desktop: "<script async fetchpriority=\"high\" data-cfasync=\"false\" src=\"https://bauval.org/21/0c81a67b1e57a8e289365369d700ad3a\"></script><div id=\"container-0c81a67b1e57a8e289365369d700ad3a\"></div>",
        },
        box: {
          mobile: "<script>atOptions={'key':'7bd59187fe49a8280c0a46267046cb99','format':'iframe','height':250,'width':300,'params':{}};</script><script data-cfasync=\"false\" src=\"https://bauval.org/22/7bd59187fe49a8280c0a46267046cb99\"></script>",
          tablet: "<script>atOptions={'key':'7bd59187fe49a8280c0a46267046cb99','format':'iframe','height':250,'width':300,'params':{}};</script><script data-cfasync=\"false\" src=\"https://bauval.org/22/7bd59187fe49a8280c0a46267046cb99\"></script>",
          desktop: "<script>atOptions={'key':'7bd59187fe49a8280c0a46267046cb99','format':'iframe','height':250,'width':300,'params':{}};</script><script data-cfasync=\"false\" src=\"https://bauval.org/22/7bd59187fe49a8280c0a46267046cb99\"></script>",
        },
        // Repeat slots (ads density 4-7 per page, 2026-12-25). Empty
        // = fall back to the primary leaderboard/box code. Create
        // unique second units in Adsterra and paste here for
        // guaranteed independent fill on every slot.
        leaderboard2: { mobile: '', tablet: '', desktop: '' },
        box2: { mobile: '', tablet: '', desktop: '' },
        railLeft: {
          mobile: '',
          tablet: '',
          desktop: "<script>atOptions={'key':'3592ed576f71d60e70349b60903da3ce','format':'iframe','height':600,'width':160,'params':{}};</script><script data-cfasync=\"false\" src=\"https://bauval.org/22/3592ed576f71d60e70349b60903da3ce\"></script>",
        },
        railRight: {
          mobile: '',
          tablet: '',
          desktop: "<script>atOptions={'key':'9a5d7415fffaf118ec7e46a1a0385b06','format':'iframe','height':300,'width':160,'params':{}};</script><script data-cfasync=\"false\" src=\"https://bauval.org/22/9a5d7415fffaf118ec7e46a1a0385b06\"></script>",
        },
      },
    },
  },

  analytics: {
    // Google Tag Manager (owner's container, installed 2026-12-25).
    // The container loads on every page from app/layout.tsx; which
    // measurement/marketing tags fire inside it is controlled in the
    // GTM dashboard, not in this codebase. Privacy Policy carries the
    // GTM/analytics cookies disclosure. Empty string = no GTM.
    gtmId: 'GTM-N4GLC7P2',
    // Direct GA4 (gtag.js) stays OFF — measurement tags belong in the
    // GTM container above, not hard-coded here.
    enabled: false,
    measurementId: '', // placeholder — empty until configured
  },

} as const;

export type SiteConfig = typeof siteConfig;
