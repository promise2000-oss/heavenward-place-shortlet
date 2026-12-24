'use client';

/**
 * First-party analytics adapter.
 *
 * Without `NEXT_PUBLIC_GA_MEASUREMENT_ID`, this deliberately collects nothing —
 * the static site works with no external service and no cookies. When a public
 * GA4 measurement ID is configured, every existing `track()` call site forwards
 * a privacy-conscious event (primitives only, never guest-identifying data).
 */

export const GA_MEASUREMENT_ID =
  process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID?.trim() ||
  process.env.NEXT_PUBLIC_ANALYTICS_ID?.trim() ||
  null;

type Gtag = (command: string, ...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: unknown[];
  }
}

export function track(
  name: string,
  properties?: Record<string, string | number | boolean | null>,
) {
  if (!GA_MEASUREMENT_ID || typeof window === 'undefined') return;
  if (typeof window.gtag !== 'function') return;
  window.gtag('event', name, properties ?? {});
}
