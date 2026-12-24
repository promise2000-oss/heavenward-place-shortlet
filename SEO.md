# Heavenward Place — SEO & Search Visibility Guide

This document is the operational companion to the codebase. It records the
canonical configuration, keyword-to-page mapping, structured data inventory,
analytics setup and the manual activities that cannot be performed from code.

## 1. Canonical domain (required before production)

`src/lib/site-url.ts` is the single source of truth for the canonical origin.
It resolves `NEXT_PUBLIC_SITE_URL` first, then `NEXT_PUBLIC_APP_URL`.

- Set `NEXT_PUBLIC_SITE_URL=https://<confirmed-official-domain>` in the hosting
  provider's build environment **before** building/deploying.
- No trailing slash, no path, no Vercel preview URL, no `localhost`.
- This origin automatically drives: canonical links, `sitemap.xml`,
  `robots.txt`, Open Graph, Twitter Cards and every JSON-LD `@id`/`url`.
- When unset in a production build, a reserved RFC 2606 placeholder
  (`https://unconfigured.example`) is used and a build warning is printed.
  **Do not publish a build with that placeholder.**

Verify after deployment:

```
curl -s https://<official-domain>/robots.txt
curl -s https://<official-domain>/sitemap.xml | head
curl -s https://<official-domain>/ | grep -i canonical
```

## 2. Brand & keyword map

Primary branded queries: `Heavenward Place`, `Heavenward Place Shortlet`,
`Heavenward Shortlet`, `Heavenward Place Lagos`, `Heavenward Place Apartments`,
`Heavenward Serviced Apartments`, `Heavenward Place Accommodation`,
`Heavenward Place Booking`.

| Search intent | Target page |
|---|---|
| Brand / official site / broad "Heavenward" | `/` (H1, title, description, Organization + WebSite + LodgingBusiness) |
| Shortlet & serviced apartments in Lagos (commercial) | `/stay` |
| Individual residences by name, type and Lagos area | `/stay/[slug]` (6 pages) |
| Corporate accommodation, extended stays, concierge | `/concierge`, `/stay`, `/about` |
| Booking enquiries / contact | `/contact` |
| Company identity & trust | `/about` |
| Informational / editorial | `/insights`, `/insights/[slug]` |
| Business & investment opportunities | `/opportunities`, `/opportunities/business`, `/opportunities/investment`, child pages |

Verified operating areas from `src/data/properties.ts`: Victoria Island, Ikoyi,
Lekki Phase 1, Ikeja GRA, Ikeja and Italoh (all Lagos, Nigeria). Do not publish
location landing pages for areas without verified operations.

**Editorial roadmap (owner-approved, quality-first):**
1. Shortlet vs serviced apartments in Lagos — linking to `/stay` and `/concierge`.
2. How to book a shortlet apartment in Lagos — linking to `/stay` and `/contact`.
3. Best areas to stay in Lagos for business — strictly limited to verified areas.
4. What to consider when booking a luxury shortlet.
5. Extended-stay accommodation in Lagos for corporate teams.

## 3. Structured data inventory

| Page | Schema |
|---|---|
| Global (root layout) | `@graph`: `Organization`, `WebSite`, `LodgingBusiness` |
| `/stay/[slug]` | `Apartment` (name, description, images, area, floor size, occupancy, bedrooms, bathrooms, amenities, check-in/out, published NGN nightly `Offer`, provider `@id`) + `BreadcrumbList` |
| `/insights/[slug]` | `Article` + `BreadcrumbList` |
| Pages with `PageHeader` breadcrumbs | `BreadcrumbList` |

No `AggregateRating`, `review`, price-range, certification or street-level
lodging address is emitted. Verified reviews/addresses must be supplied by the
business owner before being added. Structured data does not guarantee rich results.

## 4. Google Tag Manager (single Google tag)

The site loads **one Google container tag**, `GTM-T8X85NNP`, immediately in
`<head>` on every page via `src/components/analytics/Analytics.tsx`
(`beforeInteractive` Next.js scripts), together with the `dataLayer`/`gtag`
shim. No separate GA4 `gtag/js` loader is present, so there is no duplicate
Google tag.

- Override via `NEXT_PUBLIC_GTM_ID`; set it to an empty string to disable.
- CSP in `src/lib/security/headers.ts` permits `www.googletagmanager.com` and
  `www.google-analytics.com` only while the container is enabled.
- **Page views** are fired by the tags configured inside the GTM container;
  this codebase does not emit a second `page_view` event.
- Existing `track()` call sites push dataLayer custom events (`event` key plus
  primitive properties) for GTM triggers:
  `property_viewed`, `booking_started`, `add_on_selected`, `search_submitted`,
  `assisted_search_submitted`, `enquiry_submitted`, `email_enquiry`,
  `whatsapp_enquiry`, `concierge_requested`, `opportunities_viewed`,
  `disclaimer_acknowledged`, `interest_type_selected`, `interest_submitted`,
  `next_step_selected`, `property_gallery_opened`, `opportunities_viewed`.
- In GTM, configure a GA4 Configuration tag (with your verified Measurement ID)
  plus GA4 Event tags / triggers for the custom events above, and a History
  Change or Navigation trigger if SPA route changes need extra page views.

No private credentials belong in `NEXT_PUBLIC_*` variables.

## 5. Google Search Console setup (manual)

1. Open <https://search.google.com/search-console> and add the **confirmed
   production domain** as a Domain property (covers www + non-www + subdomains).
2. Complete domain ownership verification via DNS TXT record (or use a URL-prefix
   property with HTML file/meta tag verification if DNS is unavailable).
3. Submit `https://<official-domain>/sitemap.xml` under **Sitemaps**.
4. Use **URL Inspection** on `/`, `/stay`, a property page and an insight page →
   **Request Indexing** for the homepage and key landing pages.
5. Monitor **Pages** (indexed vs excluded, errors, "Discovered – currently not
   indexed"), **Experience** (Core Web Vitals) and **Security & Manual Actions**.
6. Monitor **Performance → Queries** filtered to branded terms
   (`Heavenward Place`, `Heavenward Shortlet`, `Heavenward Place Lagos`), plus
   commercial terms (`shortlet apartments Lagos`, `serviced apartments Lagos`).
7. Track impressions, clicks, average position and pages; compare branded vs
   non-branded queries monthly. Nothing is verified, submitted or indexed until
   these steps are actually completed.

## 6. Google Business Profile preparation (manual)

Do **not** create or claim a listing without business-owner authorisation.

Required from the owner:
- Exact business name as registered/displayed (`Heavenward Place`), verified
  phone, email, website URL, and the verified public/office address or service area.
- Primary category consideration: **Serviced apartment** / **Short term rental
  agency** / **Corporate housing** (choose whichever GBP offers and accurately
  matches the business model; accommodation businesses must meet Google's
  eligibility rules and may be asked for verification/evidence).
- Business description consistent with `SITE.description` in `src/data/site.ts`.
- Genuine property/exterior/interior photography (not Unsplash placeholders).
- Review management: invite authentic guest reviews, respond professionally,
  never purchase or fabricate reviews.

## 7. External SEO action plan (manual)

- Claim and complete consistent profiles on LinkedIn, Facebook and any other
  official channels; ensure `SITE.social` matches the live accounts exactly.
- Verify the `@heavenwardplace` Twitter/X handle in `src/lib/seo.ts` or remove it.
- List accurately in relevant Lagos/Nigeria hospitality directories, business
  directories and legit accommodation platforms, using identical NAP (name,
  phone, address) and the official website URL.
- Pursue genuine editorial coverage and local travel/business publications.
- Encourage authentic guest reviews on Google and third-party platforms.
- Avoid purchased backlinks, link farms, fake reviews and keyword stuffing.

## 8. Monitoring checklist

| Signal | Where |
|---|---|
| Branded search impressions & clicks | GSC → Performance → Queries (brand filter) |
| Organic impressions, clicks, average position | GSC → Performance (compare month over month) |
| Indexed pages & errors | GSC → Pages / Sitemaps |
| Core Web Vitals (LCP, INP, CLS) | GSC → Experience; PageSpeed Insights; field data |
| Engagement & enquiries | GA4 → Events (`booking_started`, `enquiry_submitted`, `email_enquiry`, `whatsapp_enquiry`) |
| Referral & direct brand lift | GA4 → Acquisition → Traffic acquisition |

## 8b. AEO, GEO & AIO implementation

**Answer-first content:** `src/data/faqs.ts` holds verified Q&A sets rendered by
`src/components/aeo/FaqSection.tsx` (or native `<details>` on `/contact`) on the
homepage, `/stay`, `/about`, `/contact` and every property page. Every answer is
present in the initial server-rendered HTML and mirrored verbatim in `FAQPage`
JSON-LD. Google currently limits FAQ rich results to authoritative government
and health sites; FAQPage markup here is for accurate question/answer extraction,
not assumed rich results.

**LLMs.txt:** `public/llms.txt` is a concise, maintainable overview of the
brand, services, verified Lagos areas, residences, editorial resources, contact
channels and machine-readable files. It uses root-relative URLs so it works on
the confirmed production domain without inventing a hostname. Keep it in sync
with `src/data/site.ts` and `src/data/properties.ts` whenever contact details or
inventory change. It is a voluntary convention — not a guaranteed indexing
mechanism or ranking factor, and not a replacement for `sitemap.xml`,
`robots.txt` or the website.

**AI crawler policy (`src/lib/ai-crawlers.ts`):**
- Search and answer-engine retrieval crawlers (`Googlebot`, `Bingbot`,
  `OAI-SearchBot`, `ChatGPT-User`, `PerplexityBot`, `Perplexity-User`,
  `Claude-SearchBot`, `Claude-User`) are explicitly allowed the same public
  content as `*`, excluding `/book` and query-string variants.
- Training/dataset crawlers (`GPTBot`, `Google-Extended`, `ClaudeBot`,
  `anthropic-ai`, `CCBot`, `Bytespider`, `Applebot-Extended`) are opted out by
  default to respect content ownership.
- **Implication:** this favours citation/retrieval eligibility in AI search while
  opting out of model-training collection. It does not guarantee inclusion in
  any AI product. Review user-agent names against current platform documentation
  and obtain the owner's consent before changing `TRAINING_CRAWLERS`.

**Content freshness:** `sitemap.xml` emits `lastmod` only for dated articles and
legal pages; build timestamps are not used as fake freshness signals.

**AI visibility monitoring (manual):** GTM/GA4 can show AI referral traffic
(e.g. referrals from chatgpt.com, perplexity.ai, gemini.google.com) under
Acquisition, and branded enquiry counts under Events. Direct citation tracking
is not available from GSC/GA4; run a monthly manual check of the primary brand
queries and 5–10 accommodation questions across supported AI search experiences,
recording whether Heavenward Place is mentioned, cited accurately, and linked.
Do not report AI visibility scores or recommendations without evidence.

## 9. Outstanding business-owner input

- Official production domain (`NEXT_PUBLIC_SITE_URL`).
- Approval of the AI crawler policy in `src/lib/ai-crawlers.ts` (in particular
  the training-crawler opt-out) and confirmation of contact details published in
  `public/llms.txt`.
- Confirmation of phone, email, WhatsApp number, public business address and
  operating areas.
- Confirmation of LinkedIn, Facebook and any X/Instagram URLs; verify or remove
  `twitter:site` (`@heavenwardplace`).
- Genuine property photography to replace all Unsplash placeholders.
- Verified guest reviews/ratings (currently omitted rather than fabricated).
- GA4 measurement ID for the GTM container's GA4 Configuration tag (if analytics is wanted).
- Google Search Console ownership verification (manual).
- Google Business Profile authorisation and eligibility evidence (manual).
- Legal review of `src/data/legal.ts` (currently flagged pending legal review).

## 10. Placeholder photography register

All property, hero, page-header, insight and opportunity photographs currently
come from `images.unsplash.com`. They are **illustrative placeholders**, not
verified Heavenward Place property photography (`src/data/properties.ts`,
`src/components/home/Hero.tsx`, `src/app/*/page.tsx`, `src/data/insights.ts`,
`src/data/opportunities.ts`, `src/data/business-opportunities.ts`). Replace with
real, accurately captioned imagery before relying on them for booking conversion
or Google Business Profile.
