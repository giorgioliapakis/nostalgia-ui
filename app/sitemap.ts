import type { MetadataRoute } from "next"

import { BLOCKS } from "./blocks/_components/blocks-data"
import { NAV_ITEMS } from "./components/_components/nav-data"
import { GUIDES } from "./guides/_components/guides-data"

const SITE_URL = "https://nostalgia-ui.com"

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: SITE_URL, changeFrequency: "monthly", priority: 1 },
    {
      url: `${SITE_URL}/components`,
      changeFrequency: "weekly",
      priority: 0.9,
    },
    {
      url: `${SITE_URL}/components/all`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...NAV_ITEMS.map((item) => ({
      url: `${SITE_URL}/components/${item.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
    {
      url: `${SITE_URL}/blocks`,
      changeFrequency: "weekly",
      priority: 0.8,
    },
    ...GUIDES.map((guide) => ({
      url: `${SITE_URL}/guides/${guide.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.8,
    })),
    ...BLOCKS.map((block) => ({
      url: `${SITE_URL}/blocks/${block.slug}`,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ]
}
