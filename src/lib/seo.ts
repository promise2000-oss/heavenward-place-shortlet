import type { Metadata } from 'next';
import { SITE } from '@/data/site';
import { areas } from '@/data/properties';
import { absoluteSiteUrl } from '@/lib/site-url';
import type { Property } from '@/data/types';

/**
 * Central SEO utilities.
 *
 * `absoluteUrl` resolves every canonical, social and structured-data URL
 * against the single configured production origin in `src/lib/site-url.ts`.
 *
 * `buildMetadata` accepts a bare page title (without the brand suffix). The
 * root layout's `title.template` appends `| Heavenward Place` for nested
 * routes, so this utility strips any accidental duplicate brand suffix before
 * computing both the document title and the Open Graph / Twitter title.
 */

export function absoluteUrl(path: string) {
  return absoluteSiteUrl(path);
}

function stripBrandSuffix(title: string): string {
  const escaped = SITE.name.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  return title.replace(new RegExp(`\\s*[|–—-]\\s*${escaped}\\s*$`, 'i'), '').trim();
}

export function buildMetadata(options: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
  type?: 'website' | 'article';
  noIndex?: boolean;
  publishedTime?: string;
  keywords?: string[];
}) {
  const {
    title,
    description = SITE.description,
    path = '/',
    image = '/opengraph-image',
    type = 'website',
    noIndex = false,
    publishedTime,
    keywords,
  } = options;

  const cleanTitle = title ? stripBrandSuffix(title) : undefined;
  const fullTitle = cleanTitle
    ? `${cleanTitle} | ${SITE.name}`
    : `${SITE.name} — Luxury Shortlet & Serviced Apartments in Lagos`;
  const url = absoluteUrl(path);

  return {
    /*
     * Nested routes return the bare `cleanTitle` so the root layout's
     * `title.template` (`%s | Heavenward Place`) appends the brand exactly
     * once. The root page has no segment title, so it returns `fullTitle`
     * directly (an explicit `undefined` would suppress the layout default).
     *
     * `fullTitle` always carries the branded form: Open Graph, Twitter and
     * structured data do not run through `title.template`.
     */
    title: cleanTitle ?? fullTitle,
    description,
    keywords,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : {
          index: true,
          follow: true,
          googleBot: { index: true, follow: true, 'max-image-preview': 'large' as const },
        },
    openGraph: {
      type,
      url,
      title: fullTitle,
      description,
      siteName: SITE.name,
      locale: SITE.locale,
      images: [{ url: absoluteUrl(image), width: 1200, height: 630, alt: fullTitle }],
      ...(publishedTime ? { publishedTime } : {}),
    } as Metadata['openGraph'],
    twitter: {
      card: 'summary_large_image' as const,
      title: fullTitle,
      description,
      images: [absoluteUrl(image)],
    },
  };
}

const ORG_ID = `${SITE.url}/#organization`;
const WEBSITE_ID = `${SITE.url}/#website`;
const LODGING_ID = `${SITE.url}/#lodging`;

/** PNG brand mark used where a raster logo is preferred by search engines. */
const BRAND_LOGO = absoluteUrl('/apple-icon');

/**
 * Site-wide entity graph: Organization, WebSite and LodgingBusiness.
 *
 * The business/office address is attached to the Organization node only. The
 * LodgingBusiness node uses city-level geography because exact residence
 * addresses are shared with confirmed guests only — never fabricated.
 */
export function organizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': ORG_ID,
        name: SITE.name,
        legalName: SITE.legalName,
        alternateName: SITE.shortName,
        url: SITE.url,
        logo: BRAND_LOGO,
        image: absoluteUrl('/opengraph-image'),
        description: SITE.description,
        slogan: SITE.tagline,
        telephone: SITE.contact.phoneHref,
        email: SITE.contact.email,
        address: {
          '@type': 'PostalAddress',
          streetAddress: SITE.contact.address,
          addressLocality: 'Lagos',
          addressRegion: 'Lagos',
          addressCountry: 'NG',
        },
        areaServed: [
          { '@type': 'City', name: 'Lagos' },
          ...areas.map((area) => ({ '@type': 'Place', name: `${area}, Lagos` })),
        ],
        knowsAbout: [
          'Shortlet apartments in Lagos',
          'Serviced apartments in Lagos',
          'Corporate housing in Lagos',
          'Executive accommodation in Lagos',
          'Extended-stay accommodation in Lagos',
        ],
        sameAs: SITE.social.map((s) => s.href),
        contactPoint: {
          '@type': 'ContactPoint',
          contactType: 'reservations',
          telephone: SITE.contact.phoneHref,
          email: SITE.contact.email,
          areaServed: 'NG',
          availableLanguage: 'English',
        },
        subOrganization: {
          '@type': 'Organization',
          name: 'Heavenward Place — Business & Investment Opportunities',
          description:
            'A curated opportunity-discovery service introducing selected business and investment opportunities. Heavenward Place does not take custody of, hold, pool or manage customer investment funds through this website. No returns are guaranteed.',
        },
      },
      {
        '@type': 'WebSite',
        '@id': WEBSITE_ID,
        name: `${SITE.name} — Official Website`,
        url: SITE.url,
        inLanguage: 'en-NG',
        publisher: { '@id': ORG_ID },
      },
      {
        '@type': 'LodgingBusiness',
        '@id': LODGING_ID,
        name: SITE.name,
        url: SITE.url,
        image: absoluteUrl('/opengraph-image'),
        description:
          'Luxury shortlet apartments, serviced apartments, executive suites and corporate housing in Lagos, Nigeria, with concierge services for short and extended stays.',
        telephone: SITE.contact.phoneHref,
        email: SITE.contact.email,
        address: {
          '@type': 'PostalAddress',
          addressLocality: 'Lagos',
          addressRegion: 'Lagos',
          addressCountry: 'NG',
        },
        areaServed: { '@type': 'City', name: 'Lagos' },
        sameAs: SITE.social.map((s) => s.href),
        makesOffer: [
          {
            '@type': 'Offer',
            name: 'Serviced shortlet and corporate apartments in Lagos',
            category: 'Short-term accommodation',
            url: absoluteUrl('/stay'),
          },
          {
            '@type': 'Offer',
            name: 'Concierge and extended-stay services',
            category: 'Hospitality services',
            url: absoluteUrl('/concierge'),
          },
        ],
      },
    ],
  };
}

/**
 * FAQPage structured data mirroring the visible answer-first FAQ section.
 *
 * Google limits FAQ rich results to authoritative government and health sites,
 * but valid FAQPage markup remains useful for entity and question understanding
 * by answer engines and generative search systems.
 */
export function faqJsonLd(items: Array<{ question: string; answer: string }>, path: string) {
  const url = absoluteUrl(path);
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    '@id': `${url}#faq`,
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  };
}

export function breadcrumbJsonLd(trail: Array<{ name: string; url: string }>) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: trail.map((t, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: t.name,
      item: absoluteUrl(t.url),
    })),
  };
}

export function articleJsonLd(post: {
  title: string;
  excerpt: string;
  publishedAt: string;
  author: string;
  image: string;
  slug?: string;
  category?: string;
}) {
  const url = absoluteUrl(`/insights/${post.slug ?? ''}`);
  const hospitality = post.category === 'hospitality' || post.category === 'corporate-housing';
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    '@id': `${url}#article`,
    headline: post.title,
    description: post.excerpt,
    image: [absoluteUrl(post.image)],
    datePublished: post.publishedAt,
    inLanguage: 'en-NG',
    ...(hospitality ? { about: { '@id': LODGING_ID } } : {}),
    isPartOf: { '@id': WEBSITE_ID },
    author: { '@type': 'Organization', '@id': ORG_ID, name: post.author },
    publisher: {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE.name,
      logo: { '@type': 'ImageObject', url: BRAND_LOGO },
    },
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
  };
}

/** Convert a published 12-hour check-in/out label to schema.org ISO local time. */
function toIsoTime(label: string): string | undefined {
  const match = label.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!match) return undefined;
  const hour = Number(match[1]);
  const minute = match[2];
  const isPm = match[3]!.toUpperCase() === 'PM';
  const normalized = hour % 12 + (isPm ? 12 : 0);
  return `${String(normalized).padStart(2, '0')}:${minute}`;
}

/**
 * Schema.org `Apartment` data for an individual residence.
 *
 * Every field corresponds to information visible on the property page. No
 * review, rating, availability claim or street address is emitted — those
 * require verified business data.
 */
export function propertyJsonLd(property: Property, nightlyKobo: number) {
  const url = absoluteUrl(`/stay/${property.slug}`);
  const checkinTime = toIsoTime(property.checkInTime);
  const checkoutTime = toIsoTime(property.checkOutTime);

  return {
    '@context': 'https://schema.org',
    '@type': 'Apartment',
    '@id': `${url}#property`,
    name: property.name,
    description: property.description.replace(/\n\n/g, ' '),
    url,
    identifier: property.id,
    image: property.images.map((image) => image.url),
    address: {
      '@type': 'PostalAddress',
      addressLocality: property.area,
      addressRegion: property.state,
      addressCountry: property.country === 'Nigeria' ? 'NG' : property.country,
    },
    floorSize: {
      '@type': 'QuantitativeValue',
      value: property.sizeSqM,
      unitCode: 'MTK',
    },
    ...(property.bedrooms > 0 ? { numberOfRooms: property.bedrooms } : {}),
    occupancy: {
      '@type': 'QuantitativeValue',
      value: property.maxGuests,
      unitCode: 'PER',
    },
    amenityFeature: property.amenities.map((amenity) => ({
      '@type': 'LocationFeatureSpecification',
      name: amenity,
      value: true,
    })),
    additionalProperty: [
      { '@type': 'PropertyValue', name: 'Property type', value: property.type },
      { '@type': 'PropertyValue', name: 'Bathrooms', value: property.bathrooms },
      { '@type': 'PropertyValue', name: 'Bedrooms', value: property.bedrooms === 0 ? 'Studio' : property.bedrooms },
      { '@type': 'PropertyValue', name: 'Minimum stay', value: `${property.minStayNights} night${property.minStayNights === 1 ? '' : 's'}` },
    ],
    ...(checkinTime ? { checkinTime } : {}),
    ...(checkoutTime ? { checkoutTime } : {}),
    offers: {
      '@type': 'Offer',
      priceCurrency: property.currency,
      price: String(nightlyKobo / 100),
      url,
      description: 'Published nightly rate in NGN. Final availability and total are confirmed on enquiry.',
    },
    provider: { '@id': ORG_ID },
  };
}
