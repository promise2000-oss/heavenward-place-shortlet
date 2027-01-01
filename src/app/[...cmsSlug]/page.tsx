import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { buildMetadata } from '@/lib/seo';
import { getPublishedCMSContent, findCMSSection } from '@/lib/cms/public-content';
import { PageHeader } from '@/components/layout/PageHeader';
import { Container, Section, SectionHeading } from '@/components/ui/primitives';

export const dynamic = 'force-dynamic';

async function resolvePage(segments: string[]) {
  const cms = await getPublishedCMSContent();
  const slug = `/${segments.join('/')}`;
  const page = cms.pages?.find((item) => item.slug === slug);
  return { cms, page, slug };
}

export async function generateMetadata({ params }: { params: Promise<{ cmsSlug: string[] }> }): Promise<Metadata> {
  const { cmsSlug } = await params;
  const { page, slug } = await resolvePage(cmsSlug);
  if (!page) return buildMetadata({ title: 'Page not found', path: slug, noIndex: true });
  const first = page.sections[0];
  return buildMetadata({
    title: page.seoTitle || first?.heading || page.name || 'Page',
    path: slug,
    description: page.seoDescription || first?.body || `Learn more about ${page.name} at Heavenward Place.`,
    image: page.ogImage || first?.imageUrl || first?.backgroundImage,
    keywords: page.seoKeywords,
    noIndex: page.noIndex,
  });
}

export default async function CMSContentPage({ params }: { params: Promise<{ cmsSlug: string[] }> }) {
  const { cmsSlug } = await params;
  const { page, slug } = await resolvePage(cmsSlug);
  if (!page) notFound();
  const header = page.sections[0];
  const sections = page.sections.slice(1).filter((section) => section.visible !== false);

  return (
    <>
      {header?.visible !== false && <PageHeader
        cmsSlug={slug}
        eyebrow={header?.eyebrow || page.name || 'Page'}
        title={header?.heading || page.name || 'Page'}
        intro={header?.body || ''}
        image={header?.imageUrl || header?.backgroundImage || ''}
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: page.name || 'Page', url: slug }]}
      />}
      {sections.map((section) => (
        <Section
          key={section.id}
          id={section.id}
          style={{
            backgroundColor: section.backgroundColor || undefined,
            backgroundImage: section.backgroundImage ? `url("${section.backgroundImage}")` : undefined,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <Container>
            <SectionHeading
              eyebrow={section.eyebrow || undefined}
              title={section.heading || section.name || page.name || 'Section'}
              intro={section.body || undefined}
            />
            {section.videoUrl ? (
              <video className="mt-10 max-h-[620px] w-full object-cover" controls playsInline poster={section.imageUrl || undefined}>
                <source src={section.videoUrl} />
              </video>
            ) : section.imageUrl ? (
              <div className="relative mt-10 aspect-[16/9] overflow-hidden">
                <Image src={section.imageUrl} alt={section.name || page.name || 'Page section'} fill unoptimized className="object-cover" sizes="100vw" />
              </div>
            ) : null}
          </Container>
        </Section>
      ))}
    </>
  );
}
