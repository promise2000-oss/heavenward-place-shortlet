'use client';

import Script from 'next/script';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
import { GA_MEASUREMENT_ID, track } from '@/lib/analytics';

/**
 * Optional Google Analytics 4 integration.
 *
 * - Configured purely through `NEXT_PUBLIC_GA_MEASUREMENT_ID` (a public ID).
 * - Renders nothing when unconfigured, so there are no third-party requests,
 *   cookies or CSP changes by default.
 * - Automatic `send_page_view` is disabled so this component emits exactly one
 *   `page_view` per client-side route change, with no duplicate events.
 */
export function Analytics() {
  const pathname = usePathname();

  useEffect(() => {
    if (!GA_MEASUREMENT_ID) return;
    track('page_view', { page_path: pathname });
  }, [pathname]);

  if (!GA_MEASUREMENT_ID) return null;

  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(GA_MEASUREMENT_ID)}`}
        strategy="afterInteractive"
      />
      <Script id="heavenward-ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}window.gtag=gtag;gtag('js',new Date());gtag('config',${JSON.stringify(GA_MEASUREMENT_ID)},{send_page_view:false,anonymize_ip:true});`}
      </Script>
    </>
  );
}
