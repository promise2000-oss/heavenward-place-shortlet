/**
 * Response headers.
 *
 * There is no server, so these are applied by `next.config.ts` at build time and
 * served by whichever host serves the static output. Nothing here depends on a
 * runtime, which is exactly why it still works.
 *
 * The policy is unchanged in spirit from when there was an API: strict framing
 * protection, no MIME sniffing, HSTS, a conservative referrer policy, and a
 * permissions policy that denies the camera, microphone and geolocation — none
 * of which this site uses.
 */
export function createSecurityHeaders() {
  /*
   * Analytics origins are added only when a GA4 measurement ID is configured,
   * so the default static build keeps its strict zero-third-party policy.
   */
  const gaConfigured = Boolean(
    process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ||
      process.env.NEXT_PUBLIC_ANALYTICS_ID?.trim(),
  );
  const gaScript = gaConfigured ? ' https://www.googletagmanager.com' : '';
  const gaConnect = gaConfigured
    ? ' https://www.google-analytics.com https://www.googletagmanager.com'
    : '';
  const gaImage = gaConfigured ? ' https://www.google-analytics.com' : '';

  return [
    {
      source: '/:path*',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'X-Frame-Options', value: 'DENY' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'Cross-Origin-Opener-Policy', value: 'same-origin' },
        { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains; preload' },
        {
          key: 'Permissions-Policy',
          value: 'camera=(), microphone=(), geolocation=(), payment=(), interest-cohort=()',
        },
        {
          key: 'Content-Security-Policy',
          value: [
            "default-src 'self'",
            // Next.js injects inline bootstrap; styles carry inline custom properties.
            `script-src 'self' 'unsafe-inline' 'unsafe-eval'${gaScript}`,
            "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
            "font-src 'self' data: https://fonts.gstatic.com",
            'img-src ' +
              `'self' data: blob: https://images.unsplash.com https://res.cloudinary.com${gaImage}`,
            `connect-src 'self'${gaConnect}`,
            "frame-ancestors 'none'",
            "base-uri 'self'",
            "form-action 'self'",
            "object-src 'none'",
            'upgrade-insecure-requests',
          ].join('; '),
        },
      ],
    },
  ];
}
