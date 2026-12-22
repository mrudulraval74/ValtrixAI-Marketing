/**
 * Central site configuration for VERIQON TECHNOLOGIES.
 *
 * Everything that is likely to change (domain, contact addresses, store links)
 * lives here so it can be updated in one place.
 */

/**
 * Official company domain. The canonical URL actually used at build time is
 * `site` in astro.config.mjs (overridable with the SITE_URL env variable);
 * pages read it through `Astro.site`.
 */
export const OFFICIAL_DOMAIN = 'https://veriqontechnologies.in';

export const COMPANY = {
  name: 'VERIQON TECHNOLOGIES',
  shortName: 'VERIQON',
  tagline: 'Engineering Trust Through Intelligence.',
  description:
    'VERIQON TECHNOLOGIES is a technology company that builds and owns software products — including VERIQON ONE, an enterprise quality engineering platform, and FitDecoded, an AI-powered fitness and wellness app.',
} as const;

/** General company enquiries. Website enquiries are routed here with a topic-specific subject line. */
export const CONTACT_EMAIL = 'hello@veriqontechnologies.in';

/** Privacy, data protection and product support requests. */
export const SUPPORT_EMAIL = 'support@veriqontechnologies.in';

/** Registered business address and grievance officer (required in privacy notices under Indian IT rules). */
export const COMPANY_ADDRESS = '102, Girdhari Chambers, Nava Road, Khergam, Gujarat 396040, India';
export const GRIEVANCE_OFFICER = 'Mrudul Raval';

export type ProductId = 'valtrix' | 'fitdecoded';

export interface Product {
  id: ProductId;
  name: string;
  category: string;
  summary: string;
  href: string;
  platform: string;
  status: string;
}

export const PRODUCTS: Record<ProductId, Product> = {
  valtrix: {
    id: 'valtrix',
    name: 'VERIQON ONE',
    category: 'Enterprise Quality Engineering Platform',
    summary:
      'An AI-powered quality engineering platform that brings requirements, test design, automation, API, data, performance and security testing together in one governed workspace.',
    href: '/products/veriqon-one',
    platform: 'Web · Cloud · Private deployment',
    status: 'Available for demonstration',
  },
  fitdecoded: {
    id: 'fitdecoded',
    name: 'FitDecoded',
    category: 'AI-powered Fitness & Wellness App',
    summary:
      'A mobile application that helps people understand and improve their fitness journey through intelligent tracking, personalised insights and AI-assisted guidance.',
    href: '/products/fitdecoded',
    platform: 'Android (initial release)',
    status: 'In development',
  },
};

/**
 * Google Play listing for FitDecoded.
 * Leave as null until the real listing URL exists — the site then shows a
 * "Coming soon" state instead of a link.
 */
export const FITDECODED_PLAY_STORE_URL: string | null = null;

export const NAV = [
  { name: 'Home', href: '/' },
  {
    name: 'Products',
    href: '/products',
    children: [
      { name: PRODUCTS.valtrix.name, href: PRODUCTS.valtrix.href, desc: PRODUCTS.valtrix.category, accent: 'valtrix' },
      { name: PRODUCTS.fitdecoded.name, href: PRODUCTS.fitdecoded.href, desc: PRODUCTS.fitdecoded.category, accent: 'fitdecoded' },
    ],
  },
  { name: 'About Us', href: '/about' },
  { name: 'Contact', href: '/contact' },
] as const;

/** Builds a mailto: link with a subject line, used for topic routing. */
export function mailto(subject: string, body?: string, to: string = CONTACT_EMAIL): string {
  const params = new URLSearchParams({ subject });
  if (body) params.set('body', body);
  // URLSearchParams encodes spaces as "+", which mail clients show literally.
  return `mailto:${to}?${params.toString().replace(/\+/g, '%20')}`;
}
