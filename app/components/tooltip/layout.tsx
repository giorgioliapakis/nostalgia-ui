import { componentMetadata } from "@/lib/docs-metadata"

export const metadata = componentMetadata("tooltip", {
  description:
    "A Mac OS 9 Balloon Help tooltip that pops from its trigger on hover or focus.",
})

export default function Layout({ children }: { children: React.ReactNode }) {
  return children
}
