import { NextResponse } from 'next/server';
import { properties } from '@/data/properties';
import { insightPosts, insightCategories } from '@/data/insights';
import { opportunityCategories, opportunities, opportunityDisclaimer } from '@/data/opportunities';
import { businessOpportunities } from '@/data/business-opportunities';
import { legalPages } from '@/data/legal';
import { BRAND_FAQS, CONTACT_FAQS, accommodationFaqs, propertyFaqs } from '@/data/faqs';
import { CONCIERGE_SERVICES } from '@/data/types';
import { SITE, NAV, BRAND, BUSINESS_SERVICES, WHY_POINTS, TRUST_POINTS, PROCESS_HOSPITALITY, PROCESS_OPPORTUNITY } from '@/data/site';
import { ABOUT_PHILOSOPHY, ABOUT_AUDIENCES, ABOUT_HOSPITALITY_SERVICES, ABOUT_TRUST_PRINCIPLES, CONCIERGE_BENEFITS } from '@/data/about';
import { AVAILABILITY_BLOCKS } from '@/data/blocks';

export const dynamic = 'force-static';

/**
 * Public, read-only export of the current site's editable seed content.
 * It contains only content already rendered publicly; no enquiries, guest
 * records, credentials, internal notes or private booking data are exposed.
 */
export async function GET() {
  const publicProperties = properties.filter((property) => property.isActive);
  const publicInsights = insightPosts.filter((post) => post.status === 'PUBLISHED');
  const publicOpportunities = opportunities.filter((item) => item.status === 'PUBLISHED');
  const publicBusinessOpportunities = businessOpportunities.filter((item) => item.status === 'PUBLISHED');
  const publicCategories = opportunityCategories.filter((item) => item.isActive);
  const publicAvailability = AVAILABILITY_BLOCKS.map(({ id, propertyId, startDate, endDate, reason, source }) => ({ id, propertyId, startDate, endDate, reason, source, note: null, bookingId: null }));
  return NextResponse.json({
    site: { name: SITE.name, tagline: SITE.tagline, description: SITE.description, homepageTitle: SITE.homepageTitle, logoUrl: '/brand/heavenward-primary.svg', faviconUrl: '/brand/house-mark.svg', contact: SITE.contact, social: SITE.social.map((item) => ({ ...item, visible: true })) },
    navigation: NAV.map((item) => ({ label: item.label, href: item.href, visible: true })),
    footer: { tagline: SITE.tagline, description: SITE.description, copyright: '© {year} Heavenward Place. All rights reserved.', backgroundColor: BRAND.black, backgroundImage: '', links: [...NAV.filter((item) => item.href !== '/opportunities'), { label: 'Business & Investment Opportunities', href: '/opportunities', visible: true }].map((item) => ({ label: item.label, href: item.href, visible: true })) },
    collections: {
      properties: publicProperties,
      insights: publicInsights,
      insightCategories,
      opportunityCategories: publicCategories,
      opportunities: publicOpportunities,
      opportunityDisclaimer: [opportunityDisclaimer],
      bookingCopy: [{ id: "booking-flow", completionEyebrow: "— Booking request", completionHeading: "One last step, and it is a real one.", completionIntro: "Your request for", completionOutro: "is ready. Send it through whichever channel suits you and a member of the team will come back with confirmed availability and a final total.", nextStepsHeading: "WHAT HAPPENS NEXT", nextSteps: ["We check the dates against our live schedule and confirm your residence.", "You receive a final quote and an invoice. Nothing is charged yet.", "We verify your identity over a secure channel, then send access details.", "Your address, access instructions and concierge contact are shared before you land."], datesHeading: "When would you like to stay?", datesIntro: "Pick your dates and we will price the stay immediately. Nothing is reserved until we confirm with you.", guestsHeading: "Who is staying?", guestsIntro: "Just enough for us to prepare and to reach you about this stay.", noDocumentsHeading: "No documents needed here", noDocumentsBody: "We do not ask for a passport or ID number on this site — there is nowhere encrypted to store one. We verify your identity properly when we confirm the booking, over a secure channel and directly with you.", summaryHeading: "YOUR STAY", indicativeRateHeading: "INDICATIVE RATE", indicativeTotalLabel: "Indicative total", continueLabel: "CONTINUE", invalidDatesLabel: "SELECT VALID DATES TO CONTINUE" }],
      businessOpportunities: publicBusinessOpportunities,
      legalPages,
      faqs: [
        ...BRAND_FAQS.map((item) => ({ ...item, group: 'brand' })),
        ...CONTACT_FAQS.map((item) => ({ ...item, group: 'contact' })),
        ...accommodationFaqs({ min: Math.min(...publicProperties.map((p) => p.baseNightlyPrice)), max: Math.max(...publicProperties.map((p) => p.baseNightlyPrice)) }, [...new Set(publicProperties.map((p) => p.area))]).map((item) => ({ ...item, group: 'stay' })),
        ...publicProperties.flatMap((property) => propertyFaqs(property).map((item) => ({ ...item, group: 'property', propertySlug: property.slug }))),
      ],
      conciergeServices: CONCIERGE_SERVICES,
      businessServices: BUSINESS_SERVICES,
      whyPoints: WHY_POINTS,
      trustPoints: TRUST_POINTS,
      processHospitality: PROCESS_HOSPITALITY,
      processOpportunity: PROCESS_OPPORTUNITY,
      aboutPhilosophy: ABOUT_PHILOSOPHY,
      audiences: ABOUT_AUDIENCES.map((description, index) => ({ id: `audience-${index + 1}`, description })),
      hospitalityServices: ABOUT_HOSPITALITY_SERVICES,
      trustPrinciples: ABOUT_TRUST_PRINCIPLES,
      conciergeBenefits: CONCIERGE_BENEFITS,
      availabilityBlocks: publicAvailability,
    },
  }, {
    headers: { 'Cache-Control': 'public, max-age=300, s-maxage=3600' },
  });
}
