export type PublicCMSSection = {
  id: string;
  name?: string;
  eyebrow?: string;
  heading?: string;
  body?: string;
  imageUrl?: string;
  videoUrl?: string;
  backgroundColor?: string;
  backgroundImage?: string;
  visible?: boolean;
};

export type PublicCMSContent = {
  site?: { name?: string; tagline?: string; description?: string; logoUrl?: string; faviconUrl?: string; homepageTitle?: string; contact?: { phone?: string; phoneHref?: string; email?: string; whatsapp?: string; address?: string; hours?: string }; social?: Array<{ label: string; href: string; visible?: boolean }> };
  brand?: { orange?: string; black?: string; cream?: string; creamSoft?: string; white?: string };
  navigation?: Array<{ label: string; href: string; visible?: boolean }>;
  footer?: { tagline?: string; description?: string; copyright?: string; backgroundColor?: string; backgroundImage?: string; links?: Array<{label:string;href:string;visible?:boolean}> };
  pages?: Array<{ slug: string; name?: string; seoTitle?: string; seoDescription?: string; seoKeywords?: string[]; ogImage?: string; noIndex?: boolean; sections: PublicCMSSection[] }>;
  collections?: Record<string, unknown[]>;
};

const FALLBACK: PublicCMSContent = {};

export async function getPublishedCMSContent(): Promise<PublicCMSContent> {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!url || !key) return FALLBACK;

  try {
    const response = await fetch(
      `${url.replace(/\/$/, '')}/rest/v1/site_content_published?id=eq.heavenward-site&select=content,version`,
      {
        headers: { apikey: key, Authorization: `Bearer ${key}` },
        next: { revalidate: 60, tags: ['heavenward-published-content'] },
      },
    );
    if (!response.ok) return FALLBACK;
    const rows = (await response.json()) as Array<{ content?: PublicCMSContent }>;
    return rows[0]?.content ?? FALLBACK;
  } catch {
    // A CMS outage must never take down the public booking and enquiry site.
    return FALLBACK;
  }
}

export function findCMSSection(
  content: PublicCMSContent,
  slug: string,
  id?: string,
): PublicCMSSection | undefined {
  const page = content.pages?.find((item) => item.slug === slug);
  if (!page) return undefined;
  return id
    ? page.sections.find((section) => section.id === id)
    : page.sections[0];
}

export function cmsNavigation(content: PublicCMSContent) {
  return content.navigation?.filter((item) => item.visible !== false && item.label && item.href);
}

/** Read a published CMS collection, retaining the current static records as fallback. */
export function cmsRecords<T>(content: PublicCMSContent, key: string, fallback: readonly T[]): T[] {
  const records = content.collections?.[key];
  return Array.isArray(records) ? records as T[] : [...fallback];
}

export function getCMSPageSEO(
  content: PublicCMSContent,
  slug: string,
  fallback: { title: string; description: string; keywords?: string[]; image?: string; noIndex?: boolean },
) {
  const page = content.pages?.find((item) => item.slug === slug);
  const header = page?.sections[0];
  return {
    title: page?.seoTitle || header?.heading || fallback.title,
    description: page?.seoDescription || header?.body || fallback.description,
    keywords: page?.seoKeywords?.length ? page.seoKeywords : fallback.keywords,
    image: page?.ogImage || header?.imageUrl || header?.backgroundImage || fallback.image,
    noIndex: page?.noIndex ?? fallback.noIndex,
  };
}
