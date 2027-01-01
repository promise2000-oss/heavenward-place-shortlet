import type { Metadata } from 'next';
import { buildMetadata } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { InsightsBrowser } from '@/components/insights/InsightsBrowser';
import { insightPosts, insightCategories } from '@/data/insights';
import { getPublishedCMSContent, cmsRecords } from '@/lib/cms/public-content';

export const metadata: Metadata = buildMetadata({
  title: 'Insights — Corporate Housing & Lagos Accommodation Guides',
  path: '/insights',
  description:
    'Practical guides from Heavenward Place on corporate housing in Lagos, relocating a team, shortlet and serviced accommodation, and business opportunity due diligence.',
  keywords: [
    'corporate housing Lagos guide',
    'shortlet versus serviced apartments',
    'business travel accommodation Lagos',
    'investment education Nigeria',
    'due diligence guide',
  ],
});

export const dynamic = 'force-dynamic';

export default async function InsightsPage() {
  const cms = await getPublishedCMSContent();
  const posts = cmsRecords(cms, 'insights', insightPosts).filter((post: any) => post.status === 'PUBLISHED');
  const categories = cmsRecords(cms, 'insightCategories', insightCategories);
  return (
    <>
      <PageHeader
        cmsSlug="/insights" eyebrow="Insights"
        title="Practical writing, not marketing filler."
        intro="Corporate housing, opportunity education, market movement and running a business on the road — written for people who have to make decisions."
        image="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=2200&q=80"
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Insights', url: '/insights' }]}
      />

      <InsightsBrowser
        posts={insightPosts.filter((p) => p.status === 'PUBLISHED')}
        categories={insightCategories}
      />
    </>
  );
}
