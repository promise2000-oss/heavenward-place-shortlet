import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/seo';
import { publishedBusinessOpportunities } from '@/data/business-opportunities';
import { currentDisclaimer, areas } from '@/lib/catalog';
import { getPublishedCMSContent, cmsRecords } from '@/lib/cms/public-content';
import { businessOpportunities as seedBusinessOpportunities } from '@/data/business-opportunities';
import type { BusinessOpportunity, Disclaimer } from '@/data/types';
import { DisclaimerGate } from '@/components/opportunities/DisclaimerGate';
import { BusinessDetail } from '@/components/opportunities/BusinessDetail';

interface Params {
  slug: string;
}

export async function generateStaticParams() {
  return publishedBusinessOpportunities().map((o) => ({ slug: o.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cms = await getPublishedCMSContent();
  const businessItems = cmsRecords<BusinessOpportunity>(cms, 'businessOpportunities', seedBusinessOpportunities);
  const opportunity = businessItems.find((item) => item.slug === slug);
  if (!opportunity || opportunity.status !== 'PUBLISHED') {
    return buildMetadata({ title: 'Opportunity not found', path: `/opportunities/business/${slug}`, noIndex: true });
  }
  return buildMetadata({
    title: opportunity.seoTitle || opportunity.title,
    path: `/opportunities/business/${slug}`,
    description: opportunity.seoDescription || opportunity.summary,
    image: opportunity.seoImage || opportunity.imageUrl,
  });
}

export const dynamic = 'force-dynamic';

export default async function BusinessOpportunityPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const cms = await getPublishedCMSContent();
  const businessItems = cmsRecords<BusinessOpportunity>(cms, 'businessOpportunities', seedBusinessOpportunities);
  const opportunity = businessItems.find((item) => item.slug === slug);
  if (!opportunity || opportunity.status !== 'PUBLISHED') notFound();

  const disclaimer = cmsRecords<Disclaimer>(cms, 'opportunityDisclaimer', [currentDisclaimer()])[0] ?? currentDisclaimer();

  const related = businessItems.filter((item) => item.status === 'PUBLISHED')
    .filter((o) => o.slug !== opportunity.slug)
    .map((o) => ({ slug: o.slug, title: o.title, summary: o.summary, riskNotice: o.riskNotice }));

  return (
    <DisclaimerGate disclaimer={disclaimer} storageKey={`business-${opportunity.slug}`}>
      <BusinessDetail
        opportunity={opportunity}
        related={related}
        disclaimerVersion={disclaimer.version}
        stayAreas={areas}
      />
    </DisclaimerGate>
  );
}
