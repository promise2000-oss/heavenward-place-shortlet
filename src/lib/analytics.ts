/**
 * Single Google tag / analytics adapter.
 *
 * The site loads exactly one Google container tag (`GTM-T8X85NNP` by default,
 * overridable with `NEXT_PUBLIC_GTM_ID`) via `src/components/analytics/Analytics.tsx`.
 * Page views are handled by that container's own tags, so this module never
 * emits a duplicate `page_view`.
 *
 * Existing `track()` call sites forward privacy-conscious primitive-only custom
 * events to `dataLayer` for GTM triggers. When no container ID is configured,
 * `track()` is a no-op and nothing leaves the browser.
 */

export const GTM_ID = process.env.NEXT_PUBLIC_GTM_ID?.trim() || 'GTM-T8X85NNP';

type Gtag = (command: string, ...args: unknown[]) => void;

declare global {
  interface Window {
    gtag?: Gtag;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function track(
  name: string,
  properties?: Record<string, string | number | boolean | null>,
) {
  if (!GTM_ID || typeof window === 'undefined') return;
  window.dataLayer = window.dataLayer || [];
  window.dataLayer.push({ event: name, ...(properties ?? {}) });
}
