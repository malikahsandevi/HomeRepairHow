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
      enabled: false,
      units: {
        leaderboard: { mobile: '', tablet: '', desktop: '' },
        native: { mobile: '', tablet: '', desktop: '' },
        box: { mobile: '', tablet: '', desktop: '' },
        railLeft: { mobile: '', tablet: '', desktop: '' },
        railRight: { mobile: '', tablet: '', desktop: '' },
      },
    },
  },

  analytics: {
    // Analytics stays OFF by default. The site collects no personal data
    // and uses no browser storage. If you enable analytics later, add
    // consent handling for EU visitors first.
    // TODO(owner): set enabled: true and add your measurement ID only
    // after choosing a tool and updating the Privacy Policy.
    enabled: false,
    measurementId: '', // placeholder — empty until configured
  },

  affiliate: {
    // No live affiliate links in v1. Product names in guides are generic.
    // TODO(owner): after affiliate program approval (Amazon Associates,
    // Home Depot, Lowe's, etc.), add links in the guide data and keep the
    // disclosure line next to them.
    enabled: false,
  },
} as const;

export type SiteConfig = typeof siteConfig;
