import { GTM_ID } from '@/lib/analytics';

/**
 * Single Google container tag for every page.
 *
 * React 19 hoists async scripts into the document `<head>`, so these two tags
 * are emitted once in `<head>` on every route, before first-party hydration.
 * There is deliberately no separate GA4 `gtag/js` loader — one Google tag only.
 */
export function Analytics() {
  if (!GTM_ID) return null;

  return (
    <>
      <script
        async
        src={`https://www.googletagmanager.com/gtm.js?id=${encodeURIComponent(GTM_ID)}`}
      />
      <script
        dangerouslySetInnerHTML={{
          __html: [
            'window.dataLayer = window.dataLayer || [];',
            'function gtag(){dataLayer.push(arguments);}',
            'gtag(\'js\', new Date());',
          ].join('\n'),
        }}
      />
    </>
  );
}
