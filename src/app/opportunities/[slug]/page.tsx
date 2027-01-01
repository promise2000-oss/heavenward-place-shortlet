import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { buildMetadata } from '@/lib/seo';
import {
  opportunities,
  opportunitiesForCategory,
  opportunityCategories,
} from '@/data/opportunities';
import { currentDisclaimer, areas } from '@/lib/catalog';
import { getPublishedCMSContent, cmsRecords } from '@/lib/cms/public-content';
import type { Opportunity, OpportunityCategory, Disclaimer } from '@/data/types';
import { DisclaimerGate } from '@/components/opportunities/DisclaimerGate';
import { OpportunityDetail } from '@/components/opportunities/OpportunityDetail';

interface Params {
  slug: string;
}

export async function generateStaticParams() {
  return [
    ...opportunityCategories.map((c) => ({ slug: c.slug })),
    ...opportunities.filter((o) => o.status === 'PUBLISHED').map((o) => ({ slug: o.slug })),
  ];
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const cms = await getPublishedCMSContent();
  const categories = cmsRecords<OpportunityCategory>(cms, 'opportunityCategories', opportunityCategories);
  const listings = cmsRecords<Opportunity>(cms, 'opportunities', opportunities);
  const category = categories.find((item) => item.slug === slug);
  if (category) {
    return buildMetadata({
      title: category.seoTitle || category.name,
      path: `/opportunities/${slug}`,
      description: category.seoDescription || category.shortDescription,
      image: category.seoImage || category.imageUrl,
    });
  }
  const opportunity = listings.find((item) => item.slug === slug);
  if (opportunity) {
    return buildMetadata({
      title: opportunity.seoTitle || opportunity.title,
      path: `/opportunities/${slug}`,
      description: opportunity.seoDescription || opportunity.summary,
      image: opportunity.seoImage || opportunity.imageUrl,
    });
  }
  return buildMetadata({ title: 'Opportunity not found', path: `/opportunities/${slug}`, noIndex: true });
}

export const dynamic = 'force-dynamic';

export default async function OpportunityPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const cms = await getPublishedCMSContent();
  const categoryItems = cmsRecords<OpportunityCategory>(cms, 'opportunityCategories', opportunityCategories);
  const opportunityItems = cmsRecords<Opportunity>(cms, 'opportunities', opportunities);
  const category = categoryItems.find((item) => item.slug === slug);
  const opportunity = opportunityItems.find((item) => item.slug === slug);

  if (!category && !opportunity) notFound();

  const disclaimer = cmsRecords<Disclaimer>(cms, 'opportunityDisclaimer', [currentDisclaimer()])[0] ?? currentDisclaimer();

  if (category) {
    return (
      <DisclaimerGate disclaimer={disclaimer} storageKey={`category-${category.slug}`}>
        <OpportunityDetail
          kind="category"
          category={category}
          opportunities={opportunityItems.filter((o) => o.categorySlug === category.slug && o.status === 'PUBLISHED').map((o) => ({
            slug: o.slug,
            title: o.title,
            summary: o.summary,
            locationMarket: o.locationMarket,
            structure: o.structure,
            capitalRangeLabel: o.capitalRangeLabel,
            riskNotice: o.riskNotice,
            kind: o.kind,
            imageUrl: o.imageUrl,
          }))}
          disclaimerVersion={disclaimer.version}
          stayAreas={areas}
        />
      </DisclaimerGate>
    );
  }

  return (
    <DisclaimerGate disclaimer={disclaimer} storageKey={`opportunity-${opportunity!.slug}`}>
      <OpportunityDetail
        kind="opportunity"
        opportunity={{
          slug: opportunity!.slug,
          title: opportunity!.title,
          summary: opportunity!.summary,
          description: opportunity!.description,
          categorySlug: opportunity!.categorySlug,
          categoryName: categoryItems.find((item) => item.slug === opportunity!.categorySlug)?.name ?? '',
          locationMarket: opportunity!.locationMarket,
          structure: opportunity!.structure,
          capitalRangeLabel: opportunity!.capitalRangeLabel,
          riskNotice: opportunity!.riskNotice,
          kind: opportunity!.kind,
          imageUrl: opportunity!.imageUrl,
        }}
        related={opportunityItems.filter((o) => o.categorySlug === opportunity!.categorySlug && o.status === 'PUBLISHED')
          .filter((o) => o.slug !== opportunity!.slug)
          .map((o) => ({ slug: o.slug, title: o.title, summary: o.summary, riskNotice: o.riskNotice }))}
        disclaimerVersion={disclaimer.version}
        stayAreas={areas}
      />
    </DisclaimerGate>
  );
}
