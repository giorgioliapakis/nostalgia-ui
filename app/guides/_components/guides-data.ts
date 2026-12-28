/* ------------------------------------------------------------------ */
/*  Guide data: single source of truth for the sidebar, sitemap and    */
/*  share cards. Every entry must have app/guides/<slug>/page.tsx.     */
/* ------------------------------------------------------------------ */

export interface GuideItem {
  name: string
  slug: string
  title: string
  description: string
}

export const GUIDES: GuideItem[] = [
  {
    name: "Retro UI in React",
    slug: "retro-ui",
    title: "Retro UI Components for React",
    description:
      "Build a retro UI in React with Mac OS 9 windows, buttons and menus. Setup, install commands and a working example you can copy.",
  },
  {
    name: "Retro CSS Libraries",
    slug: "retro-css",
    title: "Retro CSS Libraries Compared",
    description:
      "98.css, XP.css, system.css, NES.css, React95 and nostalgia-ui compared by era, install method and what each one leaves to you.",
  },
]

export function getGuide(slug: string): GuideItem {
  const guide = GUIDES.find((g) => g.slug === slug)
  if (!guide) throw new Error(`No guide entry for "${slug}"`)
  return guide
}
