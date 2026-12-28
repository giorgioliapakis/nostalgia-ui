import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("tool-call", {
  description:
    "A Mac OS 9 row for an AI tool call: status glyph, tool name and a disclosure triangle revealing its input and output.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
