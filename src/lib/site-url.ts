/**
 * Centralised canonical origin configuration.
 *
 * Every canonical URL, sitemap entry, robots.txt directive, Open Graph URL,
 * Twitter card and JSON-LD `@id` derives from this single value.
 *
 * Precedence:
 *   1. `NEXT_PUBLIC_SITE_URL` — the official production origin (recommended).
 *   2. `NEXT_PUBLIC_APP_URL` — legacy alias, still supported.
 *   3. Local development default (`http://localhost:3000`).
 *   4. An RFC 2606 reserved placeholder in production builds when neither
 *      variable is set. This deliberately avoids shipping a Vercel preview or
 *      localhost domain as a permanent canonical, without guessing the
 *      business's official domain.
 *
 * Set `NEXT_PUBLIC_SITE_URL` to the confirmed production origin before deploy.
 */

const LOCAL_ORIGIN = 'http://localhost:3000';
const UNCONFIGURED_ORIGIN = 'https://unconfigured.example';

function normalizeOrigin(raw: string | undefined): string | null {
  if (!raw) return null;
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'http:' && parsed.protocol !== 'https:') return null;
    const base = `${parsed.protocol}//${parsed.host}`;
    const prefix = parsed.pathname.replace(/\/+$/, '');
    return prefix && prefix !== '/' ? `${base}${prefix}` : base;
  } catch {
    return null;
  }
}

const configured = normalizeOrigin(
  process.env.NEXT_PUBLIC_SITE_URL ?? process.env.NEXT_PUBLIC_APP_URL,
);

export const SITE_URL =
  configured ?? (process.env.NODE_ENV === 'development' ? LOCAL_ORIGIN : UNCONFIGURED_ORIGIN);

/** True only when a real, non-local production origin has been configured. */
export const IS_PRODUCTION_ORIGIN_CONFIGURED =
  Boolean(configured) && !/^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?(\/|$)/i.test(SITE_URL);

const warned = globalThis as typeof globalThis & { __heavenwardOriginWarned?: boolean };
if (process.env.NODE_ENV === 'production' && !IS_PRODUCTION_ORIGIN_CONFIGURED && !warned.__heavenwardOriginWarned) {
  warned.__heavenwardOriginWarned = true;
  console.warn(
    '[heavenward] NEXT_PUBLIC_SITE_URL is not set to the official production domain. ' +
      'Canonical URLs, the sitemap, robots.txt and structured data use a reserved placeholder origin. ' +
      'Set NEXT_PUBLIC_SITE_URL before deploying to production.',
  );
}

/** Resolve a site-relative path (or an already-absolute URL) against the canonical origin. */
export function absoluteSiteUrl(path: string): string {
  return new URL(path, SITE_URL).toString();
}
