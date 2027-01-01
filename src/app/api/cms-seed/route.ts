import { NextResponse } from 'next/server';
import { properties } from '@/data/properties';
import { insightPosts, insightCategories } from '@/data/insights';
import { opportunityCategories, opportunities, opportunityDisclaimer } from '@/data/opportunities';
import { businessOpportunities } from '@/data/business-opportunities';
import { legalPages } from '@/data/legal';
import { BRAND_FAQS, CONTACT_FAQS } from '@/data/faqs';
import { CONCIERGE_SERVICES } from '@/data/types';

export const dynamic = 'force-static';

/**
 * Public, read-only export of the current site's editable seed content.
 * It contains only content already rendered publicly; no enquiries, guest
 * records, credentials, internal notes or private booking data are exposed.
 */
export async function GET() {
  return NextResponse.json({
    collections: {
      properties,
      insights: insightPosts,
      insightCategories,
      opportunityCategories,
      opportunities,
      opportunityDisclaimer: [opportunityDisclaimer],
      businessOpportunities,
      legalPages,
      faqs: [...BRAND_FAQS.map((item) => ({ ...item, group: 'brand' })), ...CONTACT_FAQS.map((item) => ({ ...item, group: 'contact' }))],
      conciergeServices: CONCIERGE_SERVICES,
    },
  }, {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' },
  });
}
