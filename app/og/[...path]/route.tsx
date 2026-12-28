import { ogCard } from "../../_components/og-card"
import { BLOCKS } from "../../blocks/_components/blocks-data"
import { NAV_ITEMS } from "../../components/_components/nav-data"
import { GUIDES } from "../../guides/_components/guides-data"

export const dynamic = "force-static"
export const dynamicParams = false

/** Share card text for every page that uses `pageMetadata`, keyed by path. */
const CARDS: Record<string, { title: string; subtitle: string }> = {
  components: { title: "Components", subtitle: "Mac OS 9 components for React + shadcn" },
  "components/all": { title: "All Components", subtitle: "Mac OS 9 components for React + shadcn" },
  blocks: { title: "Blocks", subtitle: "Mac OS 9 screens for React + shadcn" },
  ...Object.fromEntries([
    ...NAV_ITEMS.map((item) => [
      `components/${item.slug}`,
      { title: item.name, subtitle: "Mac OS 9 component for React + shadcn" },
    ]),
    ...BLOCKS.map((block) => [
      `blocks/${block.slug}`,
      { title: block.name, subtitle: "Mac OS 9 screen for React + shadcn" },
    ]),
    ...GUIDES.map((guide) => [
      `guides/${guide.slug}`,
      { title: guide.title, subtitle: "nostalgia-ui.com" },
    ]),
  ]),
}

export function generateStaticParams() {
  return Object.keys(CARDS).map((path) => ({ path: path.split("/") }))
}

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const card = CARDS[(await params).path.join("/")]
  return card ? ogCard(card) : new Response("Not found", { status: 404 })
}
