import type { MetadataRoute } from 'next';
import { SITE } from '@/data/site';
import { absoluteUrl } from '@/lib/seo';
import { DISALLOWED_PATHS, SEARCH_CRAWLERS, TRAINING_CRAWLERS } from '@/lib/ai-crawlers';

/**
 * Crawler policy defined centrally in `src/lib/ai-crawlers.ts`.
 *
 * Canonical URLs consolidate query-string variants onto clean paths; `/*?*`
 * is a secondary crawl-budget guard that never blocks static assets or
 * indexable content. The private `/book` flow stays excluded for every bot.
 */
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: [...DISALLOWED_PATHS],
      },
      ...SEARCH_CRAWLERS.map((userAgent) => ({
        userAgent,
        allow: '/',
        disallow: [...DISALLOWED_PATHS],
      })),
      {
        userAgent: [...TRAINING_CRAWLERS],
        disallow: '/',
      },
    ],
    sitemap: absoluteUrl('/sitemap.xml'),
    host: SITE.url,
  };
}
