import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { Hero } from '@/components/home/Hero';
import {
  ConciergeBenefits,
  ContactCta,
  FeaturedApartments,
  HospitalityOverview,
  HowItWorks,
  InsightsTeaser,
  OpportunityOverview,
  TrustSection,
  WhyHeavenward,
} from '@/components/home/sections';
import { displayNightly, indicativeWeeklyTotals } from '@/lib/pricing';
import { featuredProperties } from '@/lib/catalog';
import { latestPosts } from '@/data/insights';
import { BRAND_FAQS } from '@/data/faqs';
import { FaqSection } from '@/components/aeo/FaqSection';
import type { PropertyCardData } from '@/components/stay/PropertyCard';
import { getPublishedCMSContent, findCMSSection, cmsRecords } from '@/lib/cms/public-content';
import { properties as seedProperties } from '@/data/properties';
import type { Property } from '@/data/types';
import type { InsightPost } from '@/data/types';
import { insightPosts as seedPosts } from '@/data/insights';
import { WHY_POINTS, TRUST_POINTS, PROCESS_HOSPITALITY, PROCESS_OPPORTUNITY } from '@/data/site';
import { opportunityCategories as seedOpportunityCategories } from '@/data/opportunities';
import { CONCIERGE_BENEFITS } from '@/data/about';

export const metadata: Metadata = buildMetadata({
  path: '/',
  title: undefined,
  description:
    'Heavenward Place is the official website for luxury shortlet apartments, serviced apartments and corporate housing in Lagos, Nigeria. Executive and extended-stay accommodation for business travellers, corporate clients and individuals.',
  keywords: [
    'Heavenward Place',
    'Heavenward Place shortlet',
    'Heavenward Place Lagos',
    'luxury shortlet apartments Lagos',
    'serviced apartments Lagos',
    'corporate accommodation Lagos',
    'executive apartments Lagos',
    'extended stay accommodation Lagos',
  ],
});

/**
 * Home renders the twelve sections in the order specified by the PRD:
 * hero → hospitality overview → featured apartments → why → business &
 * investment overview → six categories → how it works → trust → concierge &
 * long stay → insights → contact → footer.
 */
export default async function HomePage() {
  const cms = await getPublishedCMSContent();
  const section = (id: string) => findCMSSection(cms, '/', id);
  const heroContent = section('hero');
  const propertyRecords = cmsRecords<Property>(cms, 'properties', seedProperties).filter((property) => property.isActive);
  const featuredPropertiesFromCMS = cms.collections?.properties ? propertyRecords.filter((property) => property.isFeatured).slice(0, 3) : featuredProperties(3);
  const featured: PropertyCardData[] = featuredPropertiesFromCMS.map((property) => ({
    slug: property.slug,
    name: property.name,
    type: property.type,
    shortDescription: property.shortDescription,
    area: property.area,
    bedrooms: property.bedrooms,
    bathrooms: property.bathrooms,
    maxGuests: property.maxGuests,
    sizeSqM: property.sizeSqM,
    coverImage: property.images.find((i) => i.isCover)?.url ?? property.images[0]?.url ?? '',
    imageCount: property.images.length,
    amenities: property.amenities,
    minStayNights: property.minStayNights,
    isFeatured: property.isFeatured,
    // Signed-out visitors see the Hospitality rate — the primary offer.
    displayPrice: displayNightly(property, 'HOSPITALITY'),
    weekly: {
      total: indicativeWeeklyTotals(property, 'HOSPITALITY').total,
      discount:
        property.weeklyDiscountPct > 0
          ? `${property.weeklyDiscountPct}% weekly rate applied`
          : 'Weekly rate available on request',
    },
    profile: 'HOSPITALITY',
    availability: null,
  }));

  const posts = cmsRecords<InsightPost>(cms, 'insights', seedPosts).filter((post) => post.status === 'PUBLISHED').slice(0, 3);
  const whyPoints = cmsRecords(cms, 'whyPoints', WHY_POINTS);
  const categories = cmsRecords(cms, 'opportunityCategories', seedOpportunityCategories);
  const hospitalitySteps = cmsRecords(cms, 'processHospitality', PROCESS_HOSPITALITY);
  const opportunitySteps = cmsRecords(cms, 'processOpportunity', PROCESS_OPPORTUNITY);
  const trustPoints = cmsRecords(cms, 'trustPoints', TRUST_POINTS);
  const conciergeBenefits = cmsRecords(cms, 'conciergeBenefits', CONCIERGE_BENEFITS);

  return (
    <>
      <Hero content={heroContent} />
      <HospitalityOverview cms={section('hospitality')} />
      <FeaturedApartments properties={featured} cms={section('featured-stays')} />
      <WhyHeavenward cms={section('why-heavenward')} points={whyPoints} />
      <OpportunityOverview cms={section('opportunities')} categoryItems={categories} />
      <HowItWorks cms={section('how-it-works')} hospitalitySteps={hospitalitySteps} opportunitySteps={opportunitySteps} />
      <TrustSection cms={section('trust')} points={trustPoints} />
      <ConciergeBenefits cms={section('concierge')} benefits={conciergeBenefits} />
      {section('faq')?.visible !== false && <FaqSection
        heading={section('faq')?.heading || "Common questions about Heavenward Place"}
        intro={section('faq')?.body || "Direct answers about the brand, accommodation types, Lagos coverage and how enquiries work."}
        items={cmsRecords(cms, 'faqs', [...BRAND_FAQS.map((item) => ({ ...item, group: 'brand' }))]).filter((item: any) => !item.group || item.group === 'brand')}
        path="/"
      />}
      <InsightsTeaser posts={posts} cms={section('insights')} />
      <ContactCta cms={section('contact')} />
    </>
  );
}
