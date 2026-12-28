import registry from "@/registry.json"
import { BLOCKS } from "../blocks/_components/blocks-data"
import { NAV_GROUPS } from "../components/_components/nav-data"
import { GUIDES } from "../guides/_components/guides-data"

export const dynamic = "force-static"

const SITE_URL = "https://nostalgia-ui.com"

const descriptions = new Map(
  registry.items.map((item) => [item.name, item.description])
)

export function GET() {
  const lines = [
    "# nostalgia-ui",
    "",
    "> Mac OS 9 components for React, installed with the shadcn CLI. Built with Tailwind CSS v4 and UI SDK.",
    "",
    `Install one item at a time: \`npx shadcn@latest add ${SITE_URL}/r/<name>.json\`. Component names start with \`retro-\`, for example \`retro-button\`. Block names have no prefix, for example \`finder-window\`. Each install also adds the \`nostalgia-theme\` item.`,
    "",
    "## Guides",
    "",
    ...GUIDES.map((g) => `- [${g.title}](${SITE_URL}/guides/${g.slug}): ${g.description}`),
    ...NAV_GROUPS.flatMap((group) => [
      "",
      `## ${group.label}`,
      "",
      ...group.items.map((item) => {
        const description = descriptions.get(`retro-${item.slug}`)
        return `- [${item.name}](${SITE_URL}/components/${item.slug})${description ? `: ${description}` : ""}`
      }),
    ]),
    "",
    "## Blocks",
    "",
    ...BLOCKS.map((b) => `- [${b.name}](${SITE_URL}/blocks/${b.slug}): ${b.description}`),
    "",
  ]
  return new Response(lines.join("\n"), {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  })
}
