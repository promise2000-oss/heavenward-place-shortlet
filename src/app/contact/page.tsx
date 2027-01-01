import type { Metadata } from 'next';
import { Suspense } from 'react';
import { buildMetadata, faqJsonLd } from '@/lib/seo';
import { PageHeader } from '@/components/layout/PageHeader';
import { ContactForm, ContactDetails } from '@/components/contact/ContactForm';
import { Container, Section, SectionHeading } from '@/components/ui/primitives';
import { CONTACT_FAQS } from '@/data/faqs';
import { getPublishedCMSContent, cmsRecords, findCMSSection, getCMSPageSEO } from '@/lib/cms/public-content';

export async function generateMetadata(): Promise<Metadata> {
  const cms = await getPublishedCMSContent();
  const seo = getCMSPageSEO(cms, '/contact', {
    title: 'Contact & Booking Enquiries — Lagos Accommodation',
    description: 'Contact Heavenward Place to enquire about shortlet apartments, serviced accommodation, extended stays or concierge services in Lagos.',
  });
  return buildMetadata({ ...seo, path: '/contact' });
}

export default async function ContactPage({
  searchParams,
}: {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}) {
  /*
   * Parsed here rather than in the client component: `useSearchParams()` in a
   * client component opts it out of prerendering, which meant the contact form
   * — the most important element on the page — was absent from the HTML.
   */
  const cms = await getPublishedCMSContent();
  const contactFaqs = cmsRecords(cms, 'faqs', CONTACT_FAQS.map((item) => ({ ...item, group: 'contact' }))).filter((item: any) => !item.group || item.group === 'contact');
  const contactCopy = cmsRecords<Record<string, string>>(cms, 'contactCopy', [])[0] ?? {};
  const formSection = findCMSSection(cms, '/contact', 'contact-form');
  const faqSection = findCMSSection(cms, '/contact', 'contact-faq');
  const params = await searchParams;
  const raw = params.category;
  const requested = Array.isArray(raw) ? raw[0] : raw;
  const category =
    requested === 'HOSPITALITY' || requested === 'BUSINESS_INVESTMENT' || requested === 'GENERAL'
      ? requested
      : 'GENERAL';

  return (
    <>
      <PageHeader
        cmsSlug="/contact" eyebrow="Contact"
        title="Tell us what you need. We will come back with options."
        intro="A real representative responds within one business day. Whether you are housing a team, need a residence for six weeks, or want to understand whether a specific opportunity warrants a conversation — start here."
        image="https://images.unsplash.com/photo-1600607688969-a5bfcd646154?auto=format&fit=crop&w=2200&q=80"
        breadcrumbs={[{ name: 'Home', url: '/' }, { name: 'Contact', url: '/contact' }]}
      />

      {formSection?.visible !== false && <Section tone="white" style={{ backgroundColor: formSection?.backgroundColor || undefined, backgroundImage: formSection?.backgroundImage ? `url("${formSection.backgroundImage}")` : undefined, backgroundSize: "cover" }}>
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5 xl:col-span-4">
            <ContactDetails site={cms.site} copy={contactCopy} />
          </div>
          <div className="lg:col-span-7 xl:col-span-8">
            <Suspense fallback={<div className="skeleton h-96 w-full" />}>
              <ContactForm initialCategory={category} copy={contactCopy} contact={cms.site?.contact} />
            </Suspense>
          </div>
        </Container>
      </Section>}

      {faqSection?.visible !== false && <Section tone="cream-soft" style={{ backgroundColor: faqSection?.backgroundColor || undefined, backgroundImage: faqSection?.backgroundImage ? `url("${faqSection.backgroundImage}")` : undefined, backgroundSize: "cover" }}>
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-5">
            <SectionHeading
              eyebrow={faqSection?.eyebrow || "FAQ"}
              rule
              title={faqSection?.heading || "Questions we are asked most"}
              intro={faqSection?.body || "If your question is not here, ask it directly — we would rather answer it than have you guess."}
            />
            <p className="mt-8 border-l-[3px] border-[#FF9800] bg-white p-6 text-[0.9rem] leading-relaxed text-slate-700">
              For anything relating to business or investment opportunities, please read the{' '}
              <a
                href="/legal/opportunity-disclaimer"
                className="font-semibold text-black underline"
              >
                Business &amp; Investment Opportunity Disclaimer
              </a>{' '}
              first — it sets out exactly what our opportunity service is and is not.
            </p>
          </div>
          <div className="lg:col-span-7">
            <div className="border-y border-slate-200">
              {contactFaqs.map((item: any) => (
                <details key={item.question} className="group faq-item">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-heading text-[1.02rem] font-bold text-black transition-colors duration-300 hover:text-[#e08600] [&::-webkit-details-marker]:hidden">
                    <span>{item.question}</span>
                    <span
                      className="flex h-7 w-7 shrink-0 items-center justify-center border border-black/25 text-lg leading-none transition-transform duration-300 group-open:rotate-45 group-open:border-[#FF9800]"
                      aria-hidden="true"
                    >
                      +
                    </span>
                  </summary>
                  <p className="pb-6 pr-8 text-[0.94rem] leading-relaxed text-slate-600">
                    {item.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </Container>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(faqJsonLd(contactFaqs, '/contact')),
          }}
        />
      </Section>}
    </>
  );
}
