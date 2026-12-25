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

  // TODO(owner): replace with the real custom domain before launch.
  // The brief requires a custom domain — do not ship on a free subdomain.
  // This one value drives canonical tags, sitemap.xml, robots.txt and
  // Open Graph URLs.
  siteUrl: 'https://homerepairhow.example.com',

  // TODO(owner): replace with a real, monitored contact email address.
  contactEmail: '[contact-email]',

  // Author honesty: the site is run by a software developer, not a
  // licensed contractor or tradesperson. Keep this accurate.
  author: {
    name: 'Ahsan Ali',
    role: 'Software developer and site editor',
    note: 'Ahsan Ali is a software developer, not a licensed contractor, plumber, or electrician.',
  },

  // TODO(owner): legal entity name and business address, if required in
  // your jurisdiction, plus a lawyer's review of Privacy Policy / Terms.
  legalEntity: '[legal-entity-name]',
  businessAddress: '[business-address]',
  jurisdiction: '[jurisdiction]',

  ads: {
    // AdSense stays OFF until the owner confirms approval. While
    // adsEnabled is false, no ad script is loaded anywhere on the site.
    // TODO(owner): after AdSense approval, set adsEnabled: true and put
    // your publisher ID below (format: ca-pub-XXXXXXXXXXXXXXXX).
    adsEnabled: false,
    adsensePublisherId: '', // placeholder — empty until approved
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
