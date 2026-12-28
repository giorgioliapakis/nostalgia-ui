import type { Metadata } from "next"

import { BLOCKS } from "@/app/blocks/_components/blocks-data"
import { NAV_ITEMS } from "@/app/components/_components/nav-data"

interface PageMetadataOptions {
  title: string
  description: string
  /** Site path, e.g. "/components/button". Also picks the /og share card. */
  path: string
}

/**
 * Metadata for one page. Next.js replaces `openGraph` and `twitter` whole
 * instead of merging them with the root layout, so every field is set here.
 */
export function pageMetadata({ title, description, path }: PageMetadataOptions): Metadata {
  const images = [{ url: `/og${path}`, width: 1200, height: 630, alt: title }]
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: "nostalgia-ui",
      locale: "en_US",
      title,
      description,
      images,
    },
    twitter: { card: "summary_large_image", title, description, images },
  }
}

interface DocMetadataOptions {
  description: string
  /** Overrides the default "Mac OS 9 <name> for React and shadcn". */
  title?: string
}

function docMetadata(
  section: "components" | "blocks",
  items: { name: string; slug: string }[],
  slug: string,
  { description, title }: DocMetadataOptions
) {
  const item = items.find((i) => i.slug === slug)
  if (!item) throw new Error(`No ${section} entry for "${slug}"`)
  return pageMetadata({
    title: title ?? `Mac OS 9 ${item.name} for React and shadcn`,
    description,
    path: `/${section}/${slug}`,
  })
}

export function componentMetadata(slug: string, options: DocMetadataOptions) {
  return docMetadata("components", NAV_ITEMS, slug, options)
}

export function blockMetadata(slug: string, options: DocMetadataOptions) {
  return docMetadata("blocks", BLOCKS, slug, options)
}
