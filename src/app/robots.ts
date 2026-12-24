import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';
import { absoluteUrl } from '@/lib/seo';

/**
 * Canonical URLs already consolidate query-string variants onto clean paths.
 * The `/*?*` rule is a secondary crawl-budget guard for filtered/shareable
 * links; it never blocks static assets, the sitemap or indexable content.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/book', '/book/', '/*?*'],
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE.url,
  };
}
