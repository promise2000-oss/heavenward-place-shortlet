import { faqJsonLd } from '@/lib/seo';
import { Container } from '@/components/ui/primitives';
import type { FaqItem } from '@/data/faqs';

/**
 * Answer-first FAQ section.
 *
 * Native <details>/<summary> keeps every question and answer in the initial
 * server-rendered HTML (no client-side state gating), while remaining keyboard
 * accessible. `faqJsonLd` mirrors the visible Q&A exactly.
 */
export function FaqSection({
  heading,
  intro,
  items,
  path,
  id = 'faq',
}: {
  heading: string;
  intro?: string;
  items: FaqItem[];
  path: string;
  id?: string;
}) {
  if (items.length === 0) return null;

  return (
    <section id={id} className="bg-white py-16 sm:py-20" aria-labelledby={`${id}-heading`}>
      <Container className="grid gap-10 lg:grid-cols-12 lg:gap-14">
        <div className="lg:col-span-4">
          <p className="eyebrow text-black">— Frequently asked</p>
          <h2
            id={`${id}-heading`}
            className="mt-5 text-balance text-2xl font-extrabold text-black sm:text-3xl"
          >
            {heading}
          </h2>
          <span className="mt-4 block h-[3px] w-14 bg-[#FF9800]" aria-hidden="true" />
          {intro ? (
            <p className="mt-6 text-[0.92rem] leading-relaxed text-slate-600">{intro}</p>
          ) : null}
        </div>

        <div className="divide-y divide-slate-200 border-y border-slate-200 lg:col-span-8">
          {items.map((item) => (
            <details key={item.question} className="group faq-item">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-6 py-5 text-left font-heading text-[1rem] font-bold text-black transition-colors duration-300 hover:text-[#e08600] [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  className="flex h-7 w-7 shrink-0 items-center justify-center border border-black/25 text-lg leading-none transition-transform duration-300 group-open:rotate-45 group-open:border-[#FF9800]"
                  aria-hidden="true"
                >
                  +
                </span>
              </summary>
              <p className="pb-6 pr-10 text-[0.94rem] leading-relaxed text-slate-600">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Container>

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(faqJsonLd(items, path)),
        }}
      />
    </section>
  );
}
