import type { Metadata, Viewport } from 'next';
import './globals.css';
import { absoluteUrl, organizationJsonLd } from '@/lib/seo';
import { Analytics } from '@/components/analytics/Analytics';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { SITE } from '@/data/site';
import { getPublishedCMSContent, cmsNavigation, cmsRecords } from '@/lib/cms/public-content';
import { legalPages as seedLegalPages } from '@/data/legal';
import type { LegalPage } from '@/data/types';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getPublishedCMSContent();
  const siteName = cms.site?.name ?? SITE.name;
  const homepageTitle = cms.site?.homepageTitle ?? SITE.homepageTitle;
  const description = cms.site?.description ?? SITE.description;
  return {
  metadataBase: new URL(SITE.url),
  title: {
    default: homepageTitle,
    template: `%s | ${siteName}`,
  },
  description,
  applicationName: siteName,
  authors: [{ name: siteName }],
  creator: siteName,
  publisher: siteName,
  formatDetection: { telephone: true, address: false, email: true },
  manifest: '/manifest.webmanifest',
  icons: {
    icon: [
      { url: cms.site?.faviconUrl ?? '/icon.svg', type: 'image/svg+xml' },
      { url: '/brand/house-mark.svg', type: 'image/svg+xml' },
    ],
    apple: [{ url: '/apple-icon', sizes: '180x180' }],
  },
  category: 'travel',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website',
    url: absoluteUrl('/'),
    title: homepageTitle,
    description,
    siteName,
    locale: SITE.locale,
    images: [
      { url: absoluteUrl('/opengraph-image'), width: 1200, height: 630, alt: homepageTitle },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: homepageTitle,
    description: SITE.description,
    images: [absoluteUrl('/opengraph-image')],
  },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: '(prefers-color-scheme: light)', color: '#FF9800' },
    { media: '(prefers-color-scheme: dark)', color: '#000000' },
  ],
  colorScheme: 'light',
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
};

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const cms = await getPublishedCMSContent();
  const navigation = cmsNavigation(cms);
  const legalDocuments = cmsRecords<LegalPage>(cms, 'legalPages', seedLegalPages).map(({ slug, title }) => ({ slug, title }));
  return (
    /*
     * `data-scroll-behavior="smooth"` opts back in to the pre-v16 behaviour of
     * temporarily forcing `scroll-behavior: auto` during an SPA route change,
     * so navigating to a new page jumps to the top instantly while in-page
     * anchor scrolling (e.g. the skip link) stays smooth.
     */
    <html lang="en-NG" data-scroll-behavior="smooth" suppressHydrationWarning>
      <head>
        <Analytics />
      </head>
      <body className="min-h-screen bg-white antialiased" style={{ '--hp-brand-orange': cms.brand?.orange ?? '#FF9800', '--hp-brand-black': cms.brand?.black ?? '#000000', '--hp-brand-cream': cms.brand?.cream ?? '#FFE0B1', '--hp-brand-cream-soft': cms.brand?.creamSoft ?? '#FFF5E6', '--hp-brand-white': cms.brand?.white ?? '#FFFFFF' } as React.CSSProperties}>
        <script
          type="application/ld+json"
          // Structured data is a static, first-party constant.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd()) }}
        />
        <a href="#main" className="skip-link">
          Skip to main content
        </a>
        <>
          <div className="flex min-h-screen flex-col">
            <Navbar navigation={navigation} site={cms.site} />
            <main id="main" className="flex-1">
              {children}
            </main>
            <Footer content={cms.footer} site={cms.site} legalDocuments={legalDocuments} />
          </div>
        </>
      </body>
    </html>
  );
}
