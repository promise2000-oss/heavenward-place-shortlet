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
   * Google Tag Manager origins are added when the container tag is enabled
   * (default). Setting NEXT_PUBLIC_GTM_ID='' disables the tag and restores the
   * strict zero-third-party policy.
   */
  const gtmConfigured = process.env.NEXT_PUBLIC_GTM_ID?.trim() !== '';
  const gaScript = gtmConfigured ? ' https://www.googletagmanager.com' : '';
  const gaConnect = gtmConfigured
    ? ' https://www.googletagmanager.com https://www.google-analytics.com'
    : '';
  const gaImage = gtmConfigured
    ? ' https://www.google-analytics.com https://www.googletagmanager.com'
    : '';
  const gaFrame = gtmConfigured ? ' https://www.googletagmanager.com' : '';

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
            `frame-src 'self'${gaFrame}`,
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
